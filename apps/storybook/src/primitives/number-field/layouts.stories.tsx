import { NumberField } from '@tc96/primitives/number-field'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedNumberField,
  InputOnlyNumberField,
  LabeledNumberField,
  type NumberFieldArgs,
  NumberFieldCanvas,
  NumberFieldInField,
  QuantityForm,
  ScrubbableNumberField,
  numberFieldArgs,
} from './number-field-fixtures.tsx'

const meta = preview.type<{ args: NumberFieldArgs }>().meta({
  title: 'Primitives/NumberField/Layouts',
  component: NumberField,
  tags: ['!autodocs'],
  decorators: [NumberFieldCanvas],
  args: { ...numberFieldArgs, onValueChange: fn(), onValueCommitted: fn() },
  render: (args) => <ComposedNumberField {...args} />,
})

/** When the screen shows a name for the amount. */
export const LabelAbove = meta.story({
  render: (args) => <LabeledNumberField {...args} />,
})

/** When the user needs a hint about the accepted amount. */
export const LabelAboveAndDescriptionBelow = meta.story({
  render: (args) => <NumberFieldInField {...args} />,
})

/** When the user may also drag the name sideways to change the amount. */
export const ScrubLabelAbove = meta.story({
  render: (args) => <ScrubbableNumberField {...args} />,
})

/** When the amount is typed far more often than stepped. */
export const WithoutSteppers = meta.story({
  render: (args) => <InputOnlyNumberField {...args} />,
})

/** When the amount is a required field of a form. */
export const FieldAndSubmitButton = meta.story({
  render: (args) => <QuantityForm {...args} />,
})
