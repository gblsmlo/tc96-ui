import type { Meta, StoryObj } from '@storybook/react-native'
import { Input } from './input'
import { inputArgs, LabeledInput } from './input-fixtures'

const meta = {
  title: 'Primitives/Input',
  component: Input,
  args: inputArgs,
  render: (args) => <LabeledInput {...args} />,
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
