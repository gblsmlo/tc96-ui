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

export type ChatInit7Action = ChatAction
export type ChatInit7ActivityAction = RecordGroupActionMenuItem
export type ChatInit7ActivityType = ChatActivityType
export type ChatInit7ActivityStatus = ChatActivityStatus
export type ChatInit7Activity = ChatActivity

/** A deadline that expires today. */
export interface ChatInit7Deadline {
  /** Instant it expires, as an ISO 8601 string. */
  dueAt: string
  href: string
  id: string
  /** What the deadline belongs to, such as the lawsuit or the client. */
  subject: string
  title: string
}

/** Texts of `ChatInit7`; every key has an English default. */
export interface ChatInit7Labels extends ChatStartLabels, ChatActivitiesLabels {
  actions: string
  allStatuses: string
  addDeadlines: string
  deadlinesAdded: string
  deadlinesErrorTitle: string
  deadlinesTitle: (count: number) => string
  status: string
  viewDeadlines: string
}

/** Props of the alert at the top. */
export interface ChatInit7DeadlinesOptions {
  /** The deadlines of the person that still expire today, the first to expire first. Without one there is no alert. */
  deadlines: readonly ChatInit7Deadline[]
  /** The deadlines could not be loaded. The alert says so, because its absence would read as a day without deadlines. */
  deadlinesError?: boolean | undefined
  /** Called with the ids of the deadlines when the person adds them to the chat; the app adds them to `chips`, with the same ids. Without it there is no button. */
  onDeadlinesAdd?: ((deadlineIds: string[]) => void) | undefined
  /** Called by the retry button of the alert; without it there is no button. */
  onDeadlinesRetry?: (() => void) | undefined
  /** IANA time zone of the hour of a deadline. Defaults to the one of the browser. */
  timeZone?: string | undefined
}

export interface ChatInit7Props
  extends ChatStartOptions, ChatActivitiesOptions, ChatInit7DeadlinesOptions {
  /** Actions of the platform under the composer, in display order; picking one writes its prompt in the composer and never sends it. */
  actions: readonly ChatInit7Action[]
  /** Where an activity can stand, in the order the filter lists them. */
  activityStatuses: readonly ChatInit7ActivityStatus[]
  /** Texts the component shows; any key left out keeps its English default. */
  labels?: Partial<ChatInit7Labels> | undefined
}
