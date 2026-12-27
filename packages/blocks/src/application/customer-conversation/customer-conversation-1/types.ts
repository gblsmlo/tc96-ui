import type { DayPickerLocale } from '@daypicker/react'
import type {
  RecordGroupActionMenuItem,
  RecordGroupFilterField,
  RecordGroupFilterOption,
  RecordGroupFilterValues,
} from '@tc96/patterns/record-group/core'
import type {
  RecordPreviewContentProps,
  RecordPreviewDefinition,
} from '@tc96/patterns/record-preview/core'
import type { CustomerConversation1Channel } from './channels'
import type { CustomerConversation1Schema } from './contact-schema-ui'

export type CustomerConversation1View = 'all' | 'mine' | 'unassigned'

/** `reply` reaches the customer through the channel; `note` stays with the team. */
export type CustomerConversation1Mode = 'note' | 'reply'

export type CustomerConversation1Delivery =
  'delivered' | 'failed' | 'read' | 'sending' | 'sent'

export interface CustomerConversation1Contact {
  /** Photo of the contact; the initials of the name show without it. */
  imageUrl?: string
  name: string
}

export interface CustomerConversation1Conversation {
  /** Id of the channel in `channels`. */
  channel: string
  /** The conversation was resolved: the main command reopens it. */
  closed?: boolean
  contact: CustomerConversation1Contact
  id: string
  /** Name of the inbox that received the conversation. */
  inbox: string
  lastMessage: {
    /** ISO 8601 instant of the message. */
    at: string
    /** Who wrote it: a reply gets an arrow in the row and a note a lock. */
    kind: CustomerConversation1Mode | 'customer'
    text: string
  }
  /** Tags of the conversation; the row shows the first and counts the others. */
  tags?: readonly string[]
  unreadCount?: number
}

interface MessageBase {
  /** ISO 8601 instant. */
  at: string
  id: string
}

export interface CustomerConversation1CustomerMessage extends MessageBase {
  kind: 'customer'
  text: string
}

export interface CustomerConversation1AgentMessage extends MessageBase {
  author: string
  /** How far the reply went in the channel. */
  delivery?: CustomerConversation1Delivery
  kind: 'reply'
  text: string
}

export interface CustomerConversation1Note extends MessageBase {
  author: string
  kind: 'note'
  text: string
}

/** What happened to the conversation, such as a new owner, as one sentence. */
export interface CustomerConversation1Event extends MessageBase {
  kind: 'event'
  text: string
}

export type CustomerConversation1Message =
  | CustomerConversation1AgentMessage
  | CustomerConversation1CustomerMessage
  | CustomerConversation1Event
  | CustomerConversation1Note

export interface CustomerConversation1Labels {
  closed: string
  closeList: string
  delivery: Readonly<Record<CustomerConversation1Delivery, string>>
  details: string
  errorDescription: string
  filter: string
  filterBy: string
  clearFilters: string
  jump: string
  listEmptyDescription: string
  listEmptyTitle: string
  listErrorTitle: string
  listLoading: string
  mode: string
  modes: Readonly<Record<CustomerConversation1Mode, string>>
  moreActions: string
  moreTags: (tags: readonly string[]) => string
  noMessagesDescription: string
  noMessagesTitle: string
  notePlaceholder: string
  noteSend: string
  reopen: string
  replyPlaceholder: string
  replySend: string
  resizeDetails: string
  resizeList: string
  resolve: string
  retry: string
  selectDescription: string
  selectTitle: string
  sentByTeam: string
  sort: string
  thread: (contact: string) => string
  threadErrorTitle: string
  threadLoading: string
  title: string
  unread: (count: number) => string
  view: string
  views: Readonly<Record<CustomerConversation1View, string>>
}

export interface CustomerConversation1Props<
  S extends RecordPreviewDefinition = CustomerConversation1Schema,
> {
  /** DayPicker locale of the calendars of the details, such as `ptBR` from `@daypicker/react/locale`. */
  calendarLocale?: DayPickerLocale
  /** Adds channels to the default ones, or replaces them, by id. */
  channels?: Readonly<Record<string, CustomerConversation1Channel>>
  /** The open conversation, which is also the selected row. While `pending` it may still be missing. */
  conversation?: CustomerConversation1Conversation
  /** The rows of the list, already filtered and sorted. */
  conversations: readonly CustomerConversation1Conversation[]
  conversationsError?: boolean
  conversationsPending?: boolean
  /** The value of the details of the open conversation, in the shape of `schema`. */
  details?: RecordPreviewContentProps<S>['value']
  /** Texts of the property displays of the details, by display. */
  detailsDisplayLabels?: RecordPreviewContentProps<S>['displayLabels']
  /** Overrides the texts of the groups of the details. */
  detailsGroupLabels?: RecordPreviewContentProps<S>['groupLabels']
  /** Handlers, options and state of one group of the details, by section id. */
  detailsGroups?: RecordPreviewContentProps<S>['groups']
  /** Adds names to the icon names the schema may use. */
  detailsIcons?: RecordPreviewContentProps<S>['icons']
  /** Texts of the record preview that shows the details. */
  detailsLabels?: RecordPreviewContentProps<S>['labels']
  /** Width of the details in pixels when they first render. */
  detailsSize?: number
  /** Content of each `slot` section of the schema, by section id. */
  detailsSlots?: RecordPreviewContentProps<S>['slots']
  /** The open conversation could not load. */
  error?: boolean
  /** Filter fields of the list, such as the inbox or the state. */
  filters?: readonly RecordGroupFilterField[]
  filterValues?: RecordGroupFilterValues
  /** Overrides the default English texts. */
  labels?: Partial<CustomerConversation1Labels>
  /** Width of the list in pixels when it first renders. */
  listSize?: number
  /** BCP 47 locale of the dates. */
  locale?: string
  /** The timeline of the open conversation, oldest first. */
  messages?: readonly CustomerConversation1Message[]
  /** Commands of the menu beside the main one; without them no menu renders. */
  moreActions?: readonly RecordGroupActionMenuItem[]
  /** Resolves the open conversation with `true` and reopens it with `false`. */
  onClosedChange?: (closed: boolean) => void
  onConversationSelect: (id: string) => void
  onConversationsRetry?: () => void
  /** Called with the whole value of the details and the ids of the group and the field that changed; without it they are read-only. */
  onDetailsChange?: RecordPreviewContentProps<S>['onValueChange']
  onDetailsSizeChange?: (size: number) => void
  onFilterValuesChange?: (values: RecordGroupFilterValues) => void
  onListSizeChange?: (size: number) => void
  /** Called with the id of the command, and with the option chosen in one with `options`. */
  onMoreAction?: (id: string, value?: string) => void
  onRetry?: () => void
  onSend: (text: string, mode: CustomerConversation1Mode) => void
  onSortChange?: (value: string) => void
  onViewChange: (view: CustomerConversation1View) => void
  /** The open conversation is loading. */
  pending?: boolean
  /** The details to show, built with `defineRecordPreview`; the default has the contact, the conversation and the previous ones. */
  schema?: S
  sortOptions?: readonly RecordGroupFilterOption[]
  sortValue?: string
  /** IANA time zone the days and times are read in; the viewer's by default. */
  timeZone?: string
  /** The day the messages are dated from, which names today and yesterday; without it every day shows its date. */
  today?: Date
  view: CustomerConversation1View
  /** How many conversations each view holds. */
  viewCounts?: Readonly<Partial<Record<CustomerConversation1View, number>>>
}
