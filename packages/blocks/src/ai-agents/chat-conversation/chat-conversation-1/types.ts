import type {
  ChatAttachAction,
  ChatChip,
  ChatChipKind,
  ChatModel,
} from '../../shared/chat-composer/types'
import type {
  ChatThreadAgent,
  ChatThreadAssistantMessage,
  ChatThreadCode,
  ChatThreadFeedback,
  ChatThreadLabels,
  ChatThreadMessage,
  ChatThreadOptions,
  ChatThreadRun,
  ChatThreadSource,
  ChatThreadStarter,
  ChatThreadStep,
  ChatThreadStepKind,
  ChatThreadUserMessage,
} from '../shared/types'

export type ChatConversation1AttachAction = ChatAttachAction

export type ChatConversation1Chip = ChatChip

export type ChatConversation1ChipKind = ChatChipKind

export type ChatConversation1Model = ChatModel

export type ChatConversation1Agent = ChatThreadAgent

export type ChatConversation1AssistantMessage = ChatThreadAssistantMessage

export type ChatConversation1Code = ChatThreadCode

export type ChatConversation1Feedback = ChatThreadFeedback

export type ChatConversation1Labels = ChatThreadLabels

export type ChatConversation1Message = ChatThreadMessage

export type ChatConversation1Run = ChatThreadRun

export type ChatConversation1Source = ChatThreadSource

export type ChatConversation1Starter = ChatThreadStarter

export type ChatConversation1Step = ChatThreadStep

export type ChatConversation1StepKind = ChatThreadStepKind

export type ChatConversation1UserMessage = ChatThreadUserMessage

export interface ChatConversation1Props extends ChatThreadOptions {
  /** Extra classes merged into the root element. */
  className?: string | undefined
  /** Texts the component shows; any key left out keeps its English default. */
  labels?: Partial<ChatConversation1Labels> | undefined
}
