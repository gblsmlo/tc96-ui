export const chatPartNames = [
  'ChatConversation',
  'ChatMessage',
  'ChatDatePill',
  'ChatUnreadDivider',
  'ChatTypingIndicator',
  'ChatStatusBar',
] as const
export type ChatPartName = (typeof chatPartNames)[number]

export const chatMessageSideNames = ['incoming', 'outgoing'] as const
export type ChatMessageContractSide = (typeof chatMessageSideNames)[number]

export interface ChatConversationContractProps {
  jumpLabel: string
  label: string
}

export interface ChatMessageContractProps {
  author?: string
  bubble?: boolean
  grouped?: boolean
  side: ChatMessageContractSide
}

export interface ChatTypingIndicatorContractProps {
  label: string
}

export interface ChatStatusBarContractProps {
  description: string
  title: string
}
