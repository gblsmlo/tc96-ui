import { Fieldset, FieldsetLegend } from '@tc96/primitives/fieldset'
import preview from '../../../.storybook/preview'
import { BillingFields, FieldsetCanvas } from './fieldset-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Fieldset',
  component: Fieldset,
  subcomponents: { FieldsetLegend },
  tags: ['autodocs'],
  decorators: [FieldsetCanvas],
  render: (args) => <BillingFields {...args} />,
})

export const Default = meta.story()
