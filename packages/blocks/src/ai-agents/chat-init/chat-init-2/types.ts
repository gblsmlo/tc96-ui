import type { ChatConnector } from '../../shared/chat-composer/types'
import type { ChatStartLabels, ChatStartOptions } from '../shared/types'

export type ChatInit2Connector = ChatConnector

/** Texts of `ChatInit2`; every key has an English default. */
export type ChatInit2Labels = ChatStartLabels

export interface ChatInit2Props extends ChatStartOptions {
  /** Texts the component shows; any key left out keeps its English default. */
  labels?: Partial<ChatInit2Labels>
}
