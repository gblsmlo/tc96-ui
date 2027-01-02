import type { RecordGroupActionMenuItem } from '@tc96/patterns/records/record-group/core'
import type {
  ChatComposerLabels,
  ChatComposerOptions,
} from '../../shared/chat-composer/types'
import type {
  ChatHistoryConversation,
  ChatHistoryLabels,
  ChatHistoryOptions,
} from '../shared/types'

export type ChatInit1Conversation = ChatHistoryConversation

/** An entry of the menu of a conversation. */
export type ChatInit1ConversationAction = RecordGroupActionMenuItem

export interface ChatInit1Suggestion {
  id: string
  label: string
  /** Text written in the composer when the user picks the suggestion. */
  prompt: string
}

/** Texts of `ChatInit1`; every key has an English default. */
export interface ChatInit1Labels extends ChatComposerLabels, ChatHistoryLabels {
  greeting: string
  recent: string
  suggestions: string
}

export interface ChatInit1Props
  extends ChatComposerOptions, ChatHistoryOptions {
  /** Extra classes merged into the root element. */
  className?: string
  /** The conversations to resume, most recent first; an empty list gives way to `suggestions`. */
  conversations: readonly ChatInit1Conversation[]
  /** Texts the component shows; any key left out keeps its English default. */
  labels?: Partial<ChatInit1Labels>
  /** Called with the text that opens the new conversation. */
  onSend: (text: string) => void
  /** The new conversation is being created; blocks a second send. */
  sending?: boolean
  /** First prompts for someone with no conversation yet. */
  suggestions?: readonly ChatInit1Suggestion[]
}
