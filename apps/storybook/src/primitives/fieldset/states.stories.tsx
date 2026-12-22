import { Fieldset } from '@tc96/primitives/fieldset'
import preview from '../../../.storybook/preview'
import { BillingFields, FieldsetCanvas } from './fieldset-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Fieldset/States',
  component: Fieldset,
  tags: ['!autodocs'],
  decorators: [FieldsetCanvas],
  render: (args) => <BillingFields {...args} />,
})

/** The group is not available yet; the user cannot focus or edit any field. */
export const Disabled = meta.story({ args: { disabled: true } })
