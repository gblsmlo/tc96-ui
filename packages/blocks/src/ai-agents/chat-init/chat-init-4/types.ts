import type { RecordGroupActionMenuItem } from '@tc96/patterns/records/record-group/core'
import type {
  ChatAction,
  ChatHistoryConversation,
  ChatHistoryLabels,
  ChatHistoryOptions,
  ChatStartLabels,
  ChatStartOptions,
} from '../shared/types'

export type ChatInit4Action = ChatAction

export type ChatInit4Conversation = ChatHistoryConversation

/** An entry of the menu of a conversation. */
export type ChatInit4ConversationAction = RecordGroupActionMenuItem

/** Texts of `ChatInit4`; every key has an English default. */
export interface ChatInit4Labels extends ChatStartLabels, ChatHistoryLabels {
  actions: string
  history: string
}

export interface ChatInit4Props extends ChatStartOptions, ChatHistoryOptions {
  /** Actions of the platform under the composer, in display order; picking one writes its prompt in the composer and never sends it. */
  actions: readonly ChatInit4Action[]
  /** Texts the component shows; any key left out keeps its English default. */
  labels?: Partial<ChatInit4Labels>
}
