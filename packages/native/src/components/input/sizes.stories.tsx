import type { Meta, StoryObj } from '@storybook/react-native'
import { Input } from './input'
import { InputSizeColumn, inputArgs, LabeledInput } from './input-fixtures'

const meta = {
  title: 'Primitives/Input/Sizes',
  component: Input,
  args: inputArgs,
  render: (args) => <LabeledInput {...args} />,
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const All: Story = {
  render: (args) => <InputSizeColumn {...args} />,
}

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }
