import type { RecordGroupActionMenuItem } from '@tc96/patterns/records/record-group/core'
import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'
import type {
  ChatComposerLabels,
  ChatComposerOptions,
} from '../../shared/chat-composer/types'

/** Texts of the start screens, on top of those of the composer. */
export interface ChatStartLabels extends ChatComposerLabels {
  title: string
}

/** Props the start screens share. */
export interface ChatStartOptions extends ChatComposerOptions {
  /** Extra classes merged into the root element. */
  className?: string | undefined
  /** Called with the text that opens the conversation. */
  onSend: (text: string) => void
  /** The conversation is being created; blocks a second send. */
  sending?: boolean | undefined
}

/** An action of the platform started from the chat, such as noting an expense. */
export interface ChatAction {
  icon?: ReactNode
  id: string
  label: string
  /** Instructions with the context of the action, written in the composer when the user picks it. */
  prompt: string
}

/** A conversation of the history. */
export interface ChatHistoryConversation {
  /** Instant the conversation was created, as an ISO 8601 string. */
  createdAt: string
  href: string
  id: string
  title: string
}

/** Texts of the history. */
export interface ChatHistoryLabels {
  conversationActions: (title: string) => string
  errorTitle: string
  loading: string
  retry: string
  showLess: string
  showMore: string
}

/** Props of the blocks that show the history. */
export interface ChatHistoryOptions {
  /** Entries of the menu of each conversation; without them there is no menu. */
  conversationActions?: readonly RecordGroupActionMenuItem[] | undefined
  /** The conversations, most recent first. */
  conversations: readonly ChatHistoryConversation[]
  /** The history could not be loaded; the composer stays usable. */
  error?: boolean | undefined
  /** BCP 47 tag the dates are written in. Defaults to `en-US`. */
  locale?: string | undefined
  /** Called with the id of the menu entry and of the conversation. */
  onConversationAction?:
    ((actionId: string, conversationId: string) => void) | undefined
  /** Called by the retry button of the error state; without it there is no button. */
  onRetry?: (() => void) | undefined
  /** The history is loading; the composer stays usable. */
  pending?: boolean | undefined
  /** Renders the link of a conversation. Defaults to a plain anchor; pass the router's link to navigate client-side. */
  renderLink?: RenderLink | undefined
  /** IANA time zone the dates are read in. Defaults to the one of the viewer. */
  timeZone?: string | undefined
}
