import type { RecordGroupActionMenuItem } from '@tc96/patterns/record-group/core'
import type {
  ChatActivitiesLabels,
  ChatActivitiesOptions,
  ChatActivity,
  ChatActivityType,
} from '../shared/chat-activities-types'
import type {
  ChatAction,
  ChatStartLabels,
  ChatStartOptions,
} from '../shared/types'

export type ChatInit5Action = ChatAction
export type ChatInit5ActivityAction = RecordGroupActionMenuItem
export type ChatInit5ActivityType = Omit<ChatActivityType, 'tone'>
export type ChatInit5Activity = Omit<ChatActivity, 'statusId'>

/** Texts of `ChatInit5`; every key has an English default. */
export interface ChatInit5Labels extends ChatStartLabels, ChatActivitiesLabels {
  actions: string
}

export interface ChatInit5Props
  extends ChatStartOptions, ChatActivitiesOptions {
  /** Actions of the platform under the composer, in display order; picking one writes its prompt in the composer and never sends it. */
  actions: readonly ChatInit5Action[]
  /** Texts the component shows; any key left out keeps its English default. */
  labels?: Partial<ChatInit5Labels> | undefined
}
