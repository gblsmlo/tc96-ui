import { Fieldset } from '@tc96/primitives/fieldset'
import { expect, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  BillingCycle,
  BillingFields,
  FieldsetBeforeNeighbour,
  FieldsetCanvas,
  NestedFields,
} from './fieldset-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Fieldset/Behaviors',
  component: Fieldset,
  tags: ['!autodocs'],
  decorators: [FieldsetCanvas],
  render: (args) => <BillingFields {...args} />,
})

export const TakesItsNameFromItsLegend = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('group', { name: 'Billing details' }),
    ).toBeVisible()
  },
})

export const LeavesItsFieldsEditable = meta.story({
  play: async ({ canvas, userEvent }) => {
    const company = canvas.getByRole('textbox', { name: 'Company' })
    await userEvent.type(company, 'Acme Inc.')
    await expect(company).toHaveValue('Acme Inc.')
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <FieldsetBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('group', { name: 'Billing details' }),
    ).toBeDisabled()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const DisabledMarksItsLegendAndLabels = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    for (const text of ['Billing details', 'Company', 'Tax ID'])
      await expect(canvas.getByText(text)).toHaveAttribute('data-disabled')
  },
})

export const DisabledTurnsOffANestedFieldset = meta.story({
  args: { disabled: true },
  render: (args) => <NestedFields {...args} />,
  play: async ({ canvas }) => {
    const inner = canvas.getByRole('group', { name: 'Address' })
    await expect(within(inner).getByText('Address')).toHaveAttribute(
      'data-disabled',
    )
    for (const name of ['Street', 'City'])
      await expect(within(inner).getByRole('textbox', { name })).toBeDisabled()
  },
})

export const NamesTheRadioGroupInsideIt = meta.story({
  render: (args) => <BillingCycle {...args} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('radiogroup')).toHaveAccessibleName(
      'Billing cycle',
    )
  },
})
