import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '@tc96/primitives/input'
import { expect, fn } from 'storybook/test'
import {
  InputBeforeNeighbour,
  InputColumn,
  inputLabel,
  LabeledInput,
} from './input-fixtures.tsx'

const meta = {
  title: 'Primitives/Input/Behaviors',
  component: Input,
  tags: ['!autodocs'],
  decorators: [InputColumn],
  args: { onValueChange: fn() },
  render: (args) => <LabeledInput {...args} />,
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const TypingCallsOnValueChange: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(inputLabel)
    await userEvent.type(input, 'ana@example.com')
    await expect(input).toHaveValue('ana@example.com')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'ana@example.com',
      expect.anything(),
    )
  },
}

export const DisabledIsSkippedByTab: Story = {
  args: { disabled: true },
  render: (args) => <InputBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
}
