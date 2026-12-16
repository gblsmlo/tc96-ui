import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '@tc96/primitives/input'
import {
  InputColumn,
  inputError,
  LabeledInput,
  type LabeledInputProps,
} from './input-fixtures.tsx'

const meta = {
  title: 'Primitives/Input/States',
  component: Input,
  tags: ['!autodocs'],
  decorators: [InputColumn],
  render: (args) => <LabeledInput {...args} />,
} satisfies Meta<LabeledInputProps>

export default meta

type Story = StoryObj<LabeledInputProps>

/** The field is not available; the user cannot focus it or type in it. */
export const Disabled: Story = { args: { disabled: true } }

/** The value is wrong; the user reads the error and corrects it. */
export const Invalid: Story = {
  args: {
    'aria-invalid': true,
    defaultValue: 'ana@',
    error: inputError,
  },
}
