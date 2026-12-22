import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from '@tc96/primitives/number-field'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedNumberField,
  type NumberFieldArgs,
  NumberFieldCanvas,
  numberFieldArgs,
} from './number-field-fixtures.tsx'

const meta = preview.type<{ args: NumberFieldArgs }>().meta({
  title: 'Primitives/NumberField',
  component: NumberField,
  subcomponents: {
    NumberFieldDecrement,
    NumberFieldGroup,
    NumberFieldIncrement,
    NumberFieldInput,
    NumberFieldScrubArea,
  },
  tags: ['autodocs'],
  decorators: [NumberFieldCanvas],
  args: { ...numberFieldArgs, onValueChange: fn(), onValueCommitted: fn() },
  render: (args) => <ComposedNumberField {...args} />,
})

export const Default = meta.story()
