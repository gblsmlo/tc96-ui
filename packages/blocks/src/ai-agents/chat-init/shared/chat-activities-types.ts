import type { PropertyTone } from '@tc96/core/property-tone'
import type { RecordGroupActionMenuItem } from '@tc96/patterns/records/record-group/core'
import type { StatusType } from '@tc96/patterns/status-badge/core'
import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'

/** A kind of activity, such as an approval or a mention; an option of the filter. */
export interface ChatActivityType {
  icon?: ReactNode | undefined
  id: string
  label: string
  /** Colors the frame of the icon; without it the frame is neutral. */
  tone?: PropertyTone | undefined
}

/** Something that reached the person: a conversation to resume, a request, a mention or a finished run. */
export interface ChatActivity {
  /** Instant it happened, as an ISO 8601 string; without it the row has no time. */
  createdAt?: string | undefined
  href: string
  id: string
  title: string
  /** Id of one of the `activityStatuses`; without it the row has no status. */
  statusId?: string | undefined
  /** Id of one of the `activityTypes`. */
  typeId: string
  /** The person has not opened it yet. */
  unread?: boolean | undefined
}

/** Where an activity stands, such as pending or done; an option of the filter. */
export interface ChatActivityStatus {
  id: string
  label: string
  /** What the status means; sets the color and the icon of its badge. */
  type: StatusType
}

/** Texts of the list of activities. */
export interface ChatActivitiesLabels {
  activities: string
  activityActions: (title: string) => string
  allReadStates: string
  allStatuses: string
  allTypes: string
  clearFilters: string
  errorTitle: string
  filter: string
  loading: string
  markRead: string
  markUnread: string
  noMatches: string
  read: string
  readState: string
  retry: string
  showLess: string
  showMore: string
  status: string
  type: string
  unread: string
}

/** Props of the list of activities. */
export interface ChatActivitiesOptions {
  /** The activities, most recent first. */
  activities: readonly ChatActivity[]
  /** More entries for the menu of each activity, such as archive. */
  activityActions?: readonly RecordGroupActionMenuItem[] | undefined
  /** Where an activity can stand, in the order the filter lists them. */
  activityStatuses: readonly ChatActivityStatus[]
  /** The kinds of activity, in the order the filter lists them. */
  activityTypes: readonly ChatActivityType[]
  /** The activities could not be loaded; the composer stays usable. */
  error?: boolean | undefined
  /** BCP 47 tag the times are written in. Defaults to `en-US`. */
  locale?: string | undefined
  /** The instant the times are counted from. Defaults to now. */
  now?: Date | undefined
  /** Called with the id of an entry of `activityActions` and of the activity. */
  onActivityAction?:
    ((actionId: string, activityId: string) => void) | undefined
  /** Called by the retry button of the error state; without it there is no button. */
  onRetry?: (() => void) | undefined
  /** Called with the id of the activity and whether it is now unread; without it the menu has no read entry. */
  onUnreadChange?: ((activityId: string, unread: boolean) => void) | undefined
  /** The activities are loading; the composer stays usable. */
  pending?: boolean | undefined
  /** Renders the link of an activity. Defaults to a plain anchor; pass the router's link to navigate client-side. */
  renderLink?: RenderLink | undefined
}
