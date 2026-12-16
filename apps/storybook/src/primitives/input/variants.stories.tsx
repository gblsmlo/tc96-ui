import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '@tc96/primitives/input'
import { InputColumn, LabeledInput } from './input-fixtures.tsx'

const meta = {
  title: 'Primitives/Input/Variants',
  component: Input,
  tags: ['!autodocs'],
  decorators: [InputColumn],
  render: (args) => <LabeledInput {...args} />,
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

/** For an input inside another bordered control, such as an input group. */
export const Unstyled: Story = { args: { unstyled: true } }
