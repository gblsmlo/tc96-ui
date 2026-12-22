import { NumberField } from '@tc96/primitives/number-field'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedNumberField,
  InvalidNumberField,
  type NumberFieldArgs,
  NumberFieldCanvas,
  numberFieldArgs,
} from './number-field-fixtures.tsx'

const meta = preview.type<{ args: NumberFieldArgs }>().meta({
  title: 'Primitives/NumberField/States',
  component: NumberField,
  tags: ['!autodocs'],
  decorators: [NumberFieldCanvas],
  args: { ...numberFieldArgs, onValueChange: fn(), onValueCommitted: fn() },
  render: (args) => <ComposedNumberField {...args} />,
})

/** The amount cannot be changed yet; the user cannot focus or step it. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The amount is fixed; the user can focus and copy it. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The amount was refused; the user types or steps to another one. */
export const Invalid = meta.story({
  render: (args) => <InvalidNumberField {...args} />,
})
