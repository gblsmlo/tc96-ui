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
import type { CustomerConversation1Schema } from './contact-schema-ui'

export type CustomerConversation1AgentMessage = ConversationAgentMessage
export type CustomerConversation1Contact = ConversationContact
export type CustomerConversation1Conversation = ConversationSummary
export type CustomerConversation1CustomerMessage = ConversationCustomerMessage
export type CustomerConversation1Delivery = ConversationDelivery
export type CustomerConversation1Event = ConversationEvent
export type CustomerConversation1Message = ConversationEntry
export type CustomerConversation1Mode = ConversationMode
export type CustomerConversation1Note = ConversationNote
export type CustomerConversation1View = ConversationView
export type CustomerConversation1Labels = ConversationLabels

export type CustomerConversation1Props<
  S extends RecordPreviewDefinition = CustomerConversation1Schema,
> = ConversationInboxProps<S>
