import type { RecordGroupActionMenuItem } from '@tc96/patterns/record-group/core'
import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'
import type {
  ChatThreadAgent,
  ChatThreadLabels,
  ChatThreadMessage,
  ChatThreadOptions,
  ChatThreadStarter,
} from '../shared/types'

export type ChatConversation2Agent = ChatThreadAgent

export type ChatConversation2Message = ChatThreadMessage

export type ChatConversation2Starter = ChatThreadStarter

/** An entry of the menu of a conversation, after the pin one. */
export type ChatConversation2ChatAction = RecordGroupActionMenuItem

/** What the conversations of the side panel are grouped by. */
export type ChatConversation2GroupBy = 'date' | 'folder' | 'none' | 'status'

/** A folder or a status the conversations can be grouped under. */
export interface ChatConversation2Group {
  id: string
  label: string
}

/** A page of the platform listed under the new conversation, such as the projects. */
export interface ChatConversation2Link {
  href: string
  icon?: ReactNode | undefined
  id: string
  label: string
}

/** A conversation of the side panel. */
export interface ChatConversation2Chat {
  /** Id of one of the `folders`. */
  folderId?: string | undefined
  href: string
  id: string
  /** Lists the conversation in the first group, out of the others. */
  pinned?: boolean | undefined
  /** Id of one of the `statuses`. */
  statusId?: string | undefined
  title: string
  /** Instant of the last message, as an ISO 8601 string. */
  updatedAt: string
}

/** Texts of `ChatConversation2`; every key has an English default. */
export interface ChatConversation2Labels extends ChatThreadLabels {
  chatActions: (title: string) => string
  chats: string
  chatsErrorTitle: string
  chatsLoading: string
  closeChats: string
  groupBy: string
  groupByDate: string
  groupByFolder: string
  groupByNone: string
  groupByStatus: string
  groupSettings: (title: string) => string
  newChat: string
  noFolder: string
  noStatus: string
  older: string
  pin: string
  pinned: string
  today: string
  unpin: string
  yesterday: string
}

/** Props of the side panel. */
export interface ChatConversation2ChatsOptions {
  /** Id of the open conversation; without it the person is starting a new one. */
  activeChatId?: string | undefined
  /** More entries for the menu of each conversation, such as rename and delete. */
  chatActions?: readonly ChatConversation2ChatAction[] | undefined
  /** The conversations of the person, most recent first. */
  chats: readonly ChatConversation2Chat[]
  /** The conversations could not be loaded; the open one stays usable. */
  chatsError?: boolean | undefined
  /** The conversations are loading; the open one stays usable. */
  chatsPending?: boolean | undefined
  /** The folders, in the order their groups show. */
  folders?: readonly ChatConversation2Group[] | undefined
  /** What the conversations that are not pinned are grouped by. Defaults to `date`. */
  groupBy?: ChatConversation2GroupBy | undefined
  /** Pages of the platform under the new conversation, in display order. */
  links?: readonly ChatConversation2Link[] | undefined
  /** Called with the id of an entry of `chatActions` and of the conversation. */
  onChatAction?: ((actionId: string, chatId: string) => void) | undefined
  /** Called when the user retries loading the conversations. */
  onChatsRetry?: (() => void) | undefined
  /** Called with the grouping the user picks; without it the titles have no settings button. */
  onGroupByChange?: ((groupBy: ChatConversation2GroupBy) => void) | undefined
  /** Called when the user starts a new conversation. */
  onNewChat: () => void
  /** Called with the id of the conversation and whether it is now pinned; without it the menu has no pin entry. */
  onPinChange?: ((chatId: string, pinned: boolean) => void) | undefined
  /** Renders the links of the panel. Defaults to a plain anchor; pass the router's link to navigate client-side. */
  renderLink?: RenderLink | undefined
  /** The statuses, in the order their groups show. */
  statuses?: readonly ChatConversation2Group[] | undefined
  /** IANA time zone the days are read in. Defaults to the one of the viewer. */
  timeZone?: string | undefined
  /** The day the conversations are dated from. Defaults to now. */
  today?: Date | undefined
}

export interface ChatConversation2Props
  extends ChatThreadOptions, ChatConversation2ChatsOptions {
  /** The screen shown while no conversation is open, such as `ChatInit4`. Without it the thread shows its starter view. */
  newChat?: ReactNode | undefined
  /** Called with the new width of the panel, in pixels; save it and pass it back as `panelSize`. */
  onPanelSizeChange?: ((size: number) => void) | undefined
  /** Width of the panel when the page opens, in pixels. Defaults to 288. */
  panelSize?: number | undefined
  /** Texts the component shows; any key left out keeps its English default. */
  labels?: Partial<ChatConversation2Labels> | undefined
}
