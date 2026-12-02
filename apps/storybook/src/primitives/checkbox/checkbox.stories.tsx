import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/ui/button'
import { Checkbox } from '@tc96/ui/checkbox'
import { Form } from '@tc96/ui/form'
import { Label } from '@tc96/ui/label'
import type { FormEvent } from 'react'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  AriaLabelCheckbox,
  CardCheckbox,
  ComposedCheckbox,
  checkboxControlArgs,
  FieldCheckbox,
} from './checkbox-layouts.tsx'

const onCheckedChange = fn()
const onSubmit = fn()

const formValues = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  return { newsletter: data.get('newsletter') }
}

const meta = {
  args: { onCheckedChange },
  beforeEach: () => {
    onCheckedChange.mockClear()
    onSubmit.mockClear()
  },
  component: Checkbox,
  parameters: { layout: 'centered' },
  render: (args) => (
    <Label>
      <Checkbox {...args} />
      Label text
    </Label>
  ),
  title: 'Primitives/Checkbox',
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox', { name: 'Label text' })

    await step('Clicking toggles and reports the value', async () => {
      await expect(checkbox).toHaveAttribute('aria-checked', 'false')
      await expect(checkbox).toHaveAttribute('data-unchecked')
      await expect(checkbox.querySelector('svg')).toBeNull()
      await userEvent.click(checkbox)
      await expect(onCheckedChange).toHaveBeenLastCalledWith(
        true,
        expect.anything(),
      )
      await expect(checkbox).toHaveAttribute('aria-checked', 'true')
      await expect(checkbox).toHaveAttribute('data-checked')
      await expect(checkbox.querySelector('svg')).not.toBeNull()
      await userEvent.click(checkbox)
      await expect(onCheckedChange).toHaveBeenLastCalledWith(
        false,
        expect.anything(),
      )
      await expect(checkbox).toHaveAttribute('aria-checked', 'false')
    })

    await step('The wrapping label names and toggles it', async () => {
      await userEvent.click(canvas.getByText('Label text'))
      await expect(checkbox).toHaveAttribute('aria-checked', 'true')
    })
  },
}

export const Checked: Story = {
  args: { defaultChecked: true },
}

export const Indeterminate: Story = {
  args: { indeterminate: true },
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox')
    await expect(checkbox).toHaveAttribute('aria-checked', 'mixed')
    await expect(checkbox).toHaveAttribute('data-indeterminate')
    await expect(checkbox).not.toHaveAttribute('data-checked')
    await expect(checkbox).not.toHaveAttribute('data-unchecked')
    await expect(checkbox.querySelector('path')).toHaveAttribute(
      'd',
      'M5.252 12h13.496',
    )
  },
}

export const IndeterminateStaysWhileControlled: Story = {
  args: { indeterminate: true },
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox')
    await userEvent.click(checkbox)
    await expect(onCheckedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(checkbox).toHaveAttribute('aria-checked', 'mixed')
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox')
    await expect(checkbox).toHaveAttribute('data-disabled')
    await expect(checkbox).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(checkbox, { pointerEventsCheck: 0 })
    await userEvent.click(canvas.getByText('Label text'))
    await expect(onCheckedChange).not.toHaveBeenCalled()
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
    await userEvent.tab()
    await expect(checkbox).not.toHaveFocus()
  },
}

export const ReadOnly: Story = {
  args: { defaultChecked: true, readOnly: true },
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox')
    await expect(checkbox).toHaveAttribute('aria-readonly', 'true')
    await expect(checkbox).toHaveAttribute('data-readonly')
    await userEvent.click(checkbox)
    await userEvent.keyboard(' ')
    await expect(onCheckedChange).not.toHaveBeenCalled()
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
  },
}

export const Invalid: Story = {
  args: { 'aria-invalid': true },
}

export const WithDescription: Story = {
  render: () => (
    <ComposedCheckbox
      {...checkboxControlArgs}
      description="Describe what checking the box does."
      onCheckedChange={onCheckedChange}
    />
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox', { name: 'Label text' })

    await step('The description describes the checkbox', async () => {
      await expect(checkbox).toHaveAccessibleDescription(
        'Describe what checking the box does.',
      )
    })

    await step('The label linked by id names and toggles it', async () => {
      await userEvent.click(canvas.getByText('Label text'))
      await expect(checkbox).toHaveAttribute('aria-checked', 'true')
    })
  },
}

export const WithoutVisibleLabel: Story = {
  render: () => <AriaLabelCheckbox />,
}

export const AsCard: Story = {
  render: () => <CardCheckbox />,
}

export const InField: Story = {
  render: () => <FieldCheckbox />,
}

export const RequiredInField: Story = {
  render: () => (
    <Form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit({})
      }}
    >
      <FieldCheckbox required />
      <Button type="submit">Submit</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const checkbox = canvas.getByRole('checkbox', { name: 'Label text' })
    const submit = canvas.getByRole('button', { name: 'Submit' })
    await userEvent.click(submit)
    await expect(onSubmit).not.toHaveBeenCalled()
    await expect(checkbox).toHaveAttribute('aria-invalid', 'true')
    await expect(checkbox).toHaveAttribute('data-invalid')
    await expect(canvas.getByText('Check the box to continue.')).toBeVisible()
    await userEvent.click(checkbox)
    await expect(checkbox).not.toHaveAttribute('aria-invalid')
    await userEvent.click(submit)
    await expect(onSubmit).toHaveBeenCalledOnce()
  },
}

export const SubmitsItsValue: Story = {
  render: () => (
    <Form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => onSubmit(formValues(event))}
    >
      <Label>
        <Checkbox name="newsletter" uncheckedValue="no" value="yes" />
        Label text
      </Label>
      <Button type="submit">Submit</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const submit = canvas.getByRole('button', { name: 'Submit' })
    await userEvent.click(submit)
    await expect(onSubmit).toHaveBeenLastCalledWith({ newsletter: 'no' })
    await userEvent.click(canvas.getByRole('checkbox'))
    await userEvent.click(submit)
    await expect(onSubmit).toHaveBeenLastCalledWith({ newsletter: 'yes' })
  },
}

export const KeyboardToggle: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox')
    await userEvent.tab()
    await expect(checkbox).toHaveFocus()
    await expect(checkbox.matches(':focus-visible')).toBe(true)
    await userEvent.keyboard(' ')
    await expect(checkbox).toHaveAttribute('aria-checked', 'true')
    await userEvent.keyboard(' ')
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
  },
}

export const EnterSubmitsForm: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Form
      className="flex flex-col items-start gap-4"
      onSubmit={(event) => onSubmit(formValues(event))}
    >
      <Label>
        <Checkbox name="newsletter" />
        Label text
      </Label>
      <Button type="submit">Submit</Button>
    </Form>
  ),
  play: async ({ canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox')
    await userEvent.tab()
    await expect(checkbox).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(onSubmit).toHaveBeenCalledOnce()
    await expect(checkbox).toHaveAttribute('aria-checked', 'false')
  },
}
