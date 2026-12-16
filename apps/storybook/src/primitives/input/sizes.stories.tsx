import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '@tc96/primitives/input'
import {
  InputColumn,
  InputSizeColumn,
  LabeledInput,
} from './input-fixtures.tsx'

const meta = {
  title: 'Primitives/Input/Sizes',
  component: Input,
  tags: ['!autodocs'],
  decorators: [InputColumn],
  render: (args) => <LabeledInput {...args} />,
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const All: Story = {
  tags: ['!test', '!manifest'],
  render: (args) => <InputSizeColumn {...args} />,
}

export const Sm: Story = { args: { size: 'sm' } }

export const Lg: Story = { args: { size: 'lg' } }
