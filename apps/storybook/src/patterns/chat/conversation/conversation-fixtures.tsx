import type { Decorator } from '@storybook/react-vite'
import type { ChatDeliveryIndicatorProps } from '@tc96/patterns/chat/conversation/chat-delivery-indicator'

export const reactionOptions = [
  { emoji: '👍', label: 'Thumbs up' },
  { emoji: '❤️', label: 'Heart' },
  { emoji: '😂', label: 'Laughing' },
  { emoji: '🎉', label: 'Party' },
] as const

export const longText = [
  '@Jordan here is the full walkthrough.',
  ...Array.from(
    { length: 6 },
    (_, index) =>
      `Section ${index + 1}: the onboarding flow asks for the workspace name, then invites the team and finally connects the calendar. Each step keeps the previous answers so nobody types twice.`,
  ),
].join('\n\n')

export const deliveryControls = {
  include: ['status', 'label'] satisfies (keyof ChatDeliveryIndicatorProps)[],
}

export const MessageFrame: Decorator = (Story) => (
  <div className="w-96 max-w-full pt-16">
    <Story />
  </div>
)

export const ConversationFrame: Decorator = (Story) => (
  <div className="flex h-96 w-full max-w-md flex-col overflow-hidden rounded-xl border bg-popover">
    <Story />
  </div>
)
