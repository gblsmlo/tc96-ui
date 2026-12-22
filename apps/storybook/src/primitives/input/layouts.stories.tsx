import { Input } from '@tc96/primitives/input'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { InputColumn, LabeledInput } from './input-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Input/Layouts',
  component: Input,
  tags: ['!autodocs'],
  decorators: [InputColumn],
  args: { onValueChange: fn() },
  render: (args) => <LabeledInput {...args} />,
})

/** When the value is longer than the field: it scrolls inside the input. */
export const LongValue = meta.story({
  args: {
    className: 'w-40',
    defaultValue: 'ana.souza.finance.team@example.com',
  },
})
