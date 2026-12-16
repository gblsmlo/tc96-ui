import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '@tc96/primitives/input'
import { InputColumn, LabeledInput } from './input-fixtures.tsx'

const meta = {
  title: 'Primitives/Input/Layouts',
  component: Input,
  tags: ['!autodocs'],
  decorators: [InputColumn],
  render: (args) => <LabeledInput {...args} />,
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

/** When the value is longer than the field: it scrolls inside the input. */
export const LongValue: Story = {
  args: {
    className: 'w-40',
    defaultValue: 'ana.souza.finance.team@example.com',
  },
}
