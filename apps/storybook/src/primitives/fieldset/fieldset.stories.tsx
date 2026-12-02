import type { Meta, StoryObj } from '@storybook/react-vite'
import { Field, FieldDescription, FieldLabel } from '@tc96/ui/field'
import { Fieldset, FieldsetLegend } from '@tc96/ui/fieldset'
import { Input } from '@tc96/ui/input'
import { Label } from '@tc96/ui/label'
import { Radio, RadioGroup } from '@tc96/ui/radio-group'
import type { ComponentProps } from 'react'
import { expect, userEvent, within } from 'storybook/test'

const BillingFields = (props: ComponentProps<typeof Fieldset>) => (
  <Fieldset className="flex flex-col gap-6" {...props}>
    <FieldsetLegend>Billing details</FieldsetLegend>
    <Field>
      <FieldLabel>Company</FieldLabel>
      <Input placeholder="Enter company name" type="text" />
      <FieldDescription>The name that appears on invoices.</FieldDescription>
    </Field>
    <Field>
      <FieldLabel>Tax ID</FieldLabel>
      <Input placeholder="Enter tax identification number" type="text" />
      <FieldDescription>
        Leave it empty if the company has none.
      </FieldDescription>
    </Field>
  </Fieldset>
)

const NestedFields = (props: ComponentProps<typeof Fieldset>) => (
  <Fieldset className="flex flex-col gap-6" {...props}>
    <FieldsetLegend>Billing details</FieldsetLegend>
    <Field>
      <FieldLabel>Company</FieldLabel>
      <Input placeholder="Enter company name" type="text" />
    </Field>
    <Fieldset className="flex flex-col gap-4">
      <FieldsetLegend>Address</FieldsetLegend>
      <Field>
        <FieldLabel>Street</FieldLabel>
        <Input placeholder="Enter street and number" type="text" />
      </Field>
      <Field>
        <FieldLabel>City</FieldLabel>
        <Input placeholder="Enter city" type="text" />
      </Field>
    </Fieldset>
  </Fieldset>
)

const meta = {
  component: Fieldset,
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  subcomponents: { FieldsetLegend },
  title: 'Primitives/Fieldset',
} satisfies Meta<typeof Fieldset>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => <BillingFields {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('group', { name: 'Billing details' })
    await expect(group.tagName).toBe('FIELDSET')
    await expect(group).toHaveAttribute('data-slot', 'fieldset')
    const legend = within(group).getByText('Billing details')
    await expect(legend.tagName).toBe('DIV')
    await expect(legend).toHaveAttribute('data-slot', 'fieldset-legend')
    await expect(group).toHaveAttribute('aria-labelledby', legend.id)
    await expect(group).not.toBeDisabled()
    await expect(group).not.toHaveAttribute('data-disabled')
    const company = canvas.getByRole('textbox', { name: 'Company' })
    await userEvent.type(company, 'Acme Inc.')
    await expect(company).toHaveValue('Acme Inc.')
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => <BillingFields {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('group', { name: 'Billing details' })
    await expect(group).toBeDisabled()
    await expect(group).toHaveAttribute('data-disabled')
    await expect(within(group).getByText('Billing details')).toHaveAttribute(
      'data-disabled',
    )
    const inputs = canvas.getAllByRole('textbox')
    await expect(inputs).toHaveLength(2)
    for (const input of inputs) await expect(input).toBeDisabled()
    const labels = group.querySelectorAll('[data-slot="field-label"]')
    await expect(labels).toHaveLength(2)
    for (const label of labels)
      await expect(label).toHaveAttribute('data-disabled')
    const company = canvas.getByRole('textbox', { name: 'Company' })
    await userEvent.type(company, 'Acme Inc.')
    await expect(company).toHaveValue('')
  },
}

export const Nested: Story = {
  render: (args) => <NestedFields {...args} />,
}

export const NestedDisabled: Story = {
  args: { disabled: true },
  render: (args) => <NestedFields {...args} />,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const inner = canvas.getByRole('group', { name: 'Address' })
    await expect(inner).toHaveAttribute('data-disabled')
    await expect(within(inner).getByText('Address')).toHaveAttribute(
      'data-disabled',
    )
    await expect(
      within(inner).getByRole('textbox', { name: 'Street' }),
    ).toBeDisabled()
    await expect(
      within(inner).getByRole('textbox', { name: 'City' }),
    ).toBeDisabled()
  },
}

export const WithRadioGroup: Story = {
  render: (args) => (
    <Fieldset className="flex flex-col gap-4" {...args}>
      <FieldsetLegend>Billing cycle</FieldsetLegend>
      <RadioGroup defaultValue="monthly">
        <Label>
          <Radio value="monthly" />
          Monthly
        </Label>
        <Label>
          <Radio value="yearly" />
          Yearly
        </Label>
      </RadioGroup>
    </Fieldset>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const legend = canvas.getByText('Billing cycle')
    const radioGroup = canvas.getByRole('radiogroup', { name: 'Billing cycle' })
    await expect(radioGroup).toHaveAttribute('aria-labelledby', legend.id)
    await expect(canvas.getByRole('radio', { name: 'Monthly' })).toBeChecked()
  },
}
