import { Fieldset } from '@tc96/primitives/fieldset'
import preview from '../../../.storybook/preview'
import {
  BillingCycle,
  BillingFields,
  FieldsetCanvas,
  NestedFields,
} from './fieldset-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Fieldset/Layouts',
  component: Fieldset,
  tags: ['!autodocs'],
  decorators: [FieldsetCanvas],
  render: (args) => <BillingFields {...args} />,
})

/** When a part of the group has a title of its own. */
export const NestedFieldset = meta.story({
  render: (args) => <NestedFields {...args} />,
})

/** When the group is one choice among options. */
export const RadioGroupBelowLegend = meta.story({
  render: (args) => <BillingCycle {...args} />,
})
