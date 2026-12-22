import { Input } from '@tc96/primitives/input'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { InputColumn, inputError, LabeledInput } from './input-fixtures.tsx'

const meta = preview.type<{ args: { error?: string } }>().meta({
  title: 'Primitives/Input/States',
  component: Input,
  tags: ['!autodocs'],
  decorators: [InputColumn],
  args: { onValueChange: fn() },
  render: (args) => <LabeledInput {...args} />,
})

/** The field is not available; the user cannot focus it or type in it. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The value is wrong; the user reads the error and corrects it. */
export const Invalid = meta.story({
  args: {
    'aria-invalid': true,
    defaultValue: 'ana@',
    error: inputError,
  },
})
