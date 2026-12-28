import type { RecordPreviewDefinition } from '@tc96/patterns/record-preview/core'
import type {
  ConversationAgentMessage,
  ConversationContact,
  ConversationCustomerMessage,
  ConversationDelivery,
  ConversationEntry,
  ConversationEvent,
  ConversationInboxProps,
  ConversationLabels,
  ConversationMode,
  ConversationNote,
  ConversationSummary,
  ConversationView,
} from '../shared/types'
import type { CustomerConversation2Schema } from './contact-schema-ui'

export type CustomerConversation2AgentMessage = ConversationAgentMessage
export type CustomerConversation2Contact = ConversationContact
export type CustomerConversation2Conversation = ConversationSummary
export type CustomerConversation2CustomerMessage = ConversationCustomerMessage
export type CustomerConversation2Delivery = ConversationDelivery
export type CustomerConversation2Event = ConversationEvent
export type CustomerConversation2Message = ConversationEntry
export type CustomerConversation2Mode = ConversationMode
export type CustomerConversation2Note = ConversationNote
export type CustomerConversation2View = ConversationView

export interface CustomerConversation2Labels extends ConversationLabels {
  collapseDetails: string
  collapseList: string
  expandDetails: string
  expandList: string
}

export interface CustomerConversation2Props<
  S extends RecordPreviewDefinition = CustomerConversation2Schema,
> extends Omit<ConversationInboxProps<S>, 'labels'> {
  /** Whether the details start expanded, without `detailsOpen`. Defaults to `true`. */
  defaultDetailsOpen?: boolean
  /** Whether the list starts expanded, without `listOpen`. Defaults to `true`. */
  defaultListOpen?: boolean
  /** Controls whether the details are expanded beside the conversation; with `false` a rail keeps the icon of each tab. In a narrow space they open as a modal preview, which does not change it. */
  detailsOpen?: boolean
  /** Overrides the default English texts. */
  labels?: Partial<CustomerConversation2Labels>
  /** Controls whether the list is expanded beside the conversation; with `false` a dock keeps the avatars. In a narrow space it opens in a sheet, which does not change it. */
  listOpen?: boolean
  /** Called with the next state of the details; save it and pass it back as `defaultDetailsOpen` or `detailsOpen`. */
  onDetailsOpenChange?: (open: boolean) => void
  /** Called with the next state of the list; save it and pass it back as `defaultListOpen` or `listOpen`. */
  onListOpenChange?: (open: boolean) => void
}
