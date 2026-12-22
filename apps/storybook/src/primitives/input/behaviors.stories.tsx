import { Input } from '@tc96/primitives/input'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  InputBeforeNeighbour,
  InputColumn,
  inputLabel,
  LabeledInput,
} from './input-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Input/Behaviors',
  component: Input,
  tags: ['!autodocs'],
  decorators: [InputColumn],
  args: { onValueChange: fn() },
  render: (args) => <LabeledInput {...args} />,
})

export const TypingCallsOnValueChange = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: inputLabel })
    await userEvent.type(input, 'ana@example.com')
    await expect(input).toHaveValue('ana@example.com')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      'ana@example.com',
      expect.anything(),
    )
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <InputBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})
