import type { Meta, StoryObj } from '@storybook/react-native'
import { Input } from './input'
import { inputArgs, LabeledInput } from './input-fixtures'

const meta = {
  title: 'Primitives/Input/States',
  component: Input,
  args: inputArgs,
  render: (args) => <LabeledInput {...args} />,
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

/** The field is not available; the person cannot focus it or type in it. */
export const Disabled: Story = { args: { disabled: true } }

/** The value is wrong; the person reads the error and corrects it. */
export const Invalid: Story = {
  args: { defaultValue: 'ana@' },
  render: (args) => <LabeledInput {...args} error="Enter a valid email." />,
}
