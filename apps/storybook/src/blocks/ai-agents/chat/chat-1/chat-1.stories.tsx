import type { Meta, StoryObj } from '@storybook/react-vite'
import { Chat1 } from '@tc96/blocks/ai-agents/chat/chat-1'
import { fn } from 'storybook/test'
import {
  copilotAttachActions,
  copilotChips,
  copilotMessages,
  copilotModels,
  copilotStarters,
} from '../fixtures/chat-1.tsx'

const meta = {
  args: {
    attachActions: copilotAttachActions,
    chips: copilotChips,
    messages: copilotMessages,
    model: 'atlas-pro',
    models: copilotModels,
    onAttach: fn(),
    onChipRemove: fn(),
    onCopy: fn(),
    onFeedback: fn(),
    onModelChange: fn(),
    onRegenerate: fn(),
    onSend: fn(),
    onWebSearchChange: fn(),
    starters: copilotStarters,
  },
  component: Chat1,
  decorators: [
    (Story) => (
      <div className="flex h-svh flex-col">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/AI & Agents/Chat/Chat1',
} satisfies Meta<typeof Chat1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Chat1',
}

export const Starter: Story = {
  args: { chips: [], messages: [] },
}
