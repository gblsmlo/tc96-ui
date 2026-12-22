import type { Meta, StoryObj } from '@storybook/react-vite'
import { AiChat1 } from '@tc96/blocks/ai-agents/ai-chat/ai-chat-1'
import { fn } from 'storybook/test'
import {
  copilotAttachActions,
  copilotChips,
  copilotMessages,
  copilotModels,
  copilotStarters,
} from '../fixtures/ai-chat-1.tsx'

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
  component: AiChat1,
  decorators: [
    (Story) => (
      <div className="flex h-svh flex-col">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/AI & Agents/AI Chat/AiChat1',
} satisfies Meta<typeof AiChat1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'AiChat1',
}

export const Starter: Story = {
  args: { chips: [], messages: [] },
}
