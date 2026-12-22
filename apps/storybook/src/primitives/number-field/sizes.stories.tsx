import { NumberField } from '@tc96/primitives/number-field'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedNumberField,
  type NumberFieldArgs,
  NumberFieldCanvas,
  NumberFieldSizeColumn,
  numberFieldArgs,
} from './number-field-fixtures.tsx'

const meta = preview.type<{ args: NumberFieldArgs }>().meta({
  title: 'Primitives/NumberField/Sizes',
  component: NumberField,
  tags: ['!autodocs'],
  decorators: [NumberFieldCanvas],
  args: { ...numberFieldArgs, onValueChange: fn(), onValueCommitted: fn() },
  render: (args) => <ComposedNumberField {...args} />,
})

export const All = meta.story({
  tags: ['!test', '!manifest'],
  render: (args) => <NumberFieldSizeColumn {...args} />,
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })
