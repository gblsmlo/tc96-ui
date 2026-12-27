import type { RecordGroupActionMenuItem } from '@tc96/patterns/record-group/core'
import type {
  ChatActivitiesLabels,
  ChatActivitiesOptions,
  ChatActivity,
  ChatActivityStatus,
  ChatActivityType,
} from '../shared/chat-activities-types'
import type {
  ChatAction,
  ChatStartLabels,
  ChatStartOptions,
} from '../shared/types'

export type ChatInit6Action = ChatAction
export type ChatInit6ActivityAction = RecordGroupActionMenuItem
export type ChatInit6ActivityType = ChatActivityType
export type ChatInit6ActivityStatus = ChatActivityStatus
export type ChatInit6Activity = ChatActivity

/** Texts of `ChatInit6`; every key has an English default. */
export interface ChatInit6Labels extends ChatStartLabels, ChatActivitiesLabels {
  actions: string
  allStatuses: string
  status: string
}

export interface ChatInit6Props
  extends ChatStartOptions, ChatActivitiesOptions {
  /** Actions of the platform under the composer, in display order; picking one writes its prompt in the composer and never sends it. */
  actions: readonly ChatInit6Action[]
  /** Where an activity can stand, in the order the filter lists them. */
  activityStatuses: readonly ChatInit6ActivityStatus[]
  /** Texts the component shows; any key left out keeps its English default. */
  labels?: Partial<ChatInit6Labels> | undefined
}
