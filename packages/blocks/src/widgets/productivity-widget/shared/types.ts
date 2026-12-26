import type { ReactNode } from 'react'
import type {
  WidgetAction,
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { CardBadgeData, WidgetPerson } from '../../shared/types'

export interface Meeting {
  description?: string
  duration: string
  id: string
  people?: readonly WidgetPerson[]
  providerIcon?: ReactNode
  tag?: CardBadgeData
  time: string
  title: string
}

/** Texts of the meeting cards; every key has an English default. */
export interface MeetingLabels extends WidgetLoadLabels {
  emptyDescription: string
  emptyTitle: string
  heading: string
  join: string
  joinTo: (title: string) => string
  more: (title: string) => string
  people: string
  title: string
}

/** Props of the meeting cards; `pending`, `error` and `onRetry` come from `WidgetLoadProps`. */
export interface MeetingsProps extends WidgetLoadProps {
  /** Entries of the menu on each card; the menu needs both `actions` and `onActionSelect`. */
  actions?: readonly WidgetAction[]
  /** Extra classes merged into the root element. */
  className?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<MeetingLabels>
  /** Meetings in display order; an empty list renders the empty state. */
  meetings: readonly Meeting[]
  /** Called with the meeting id and the chosen action id. */
  onActionSelect?: (meetingId: string, actionId: string) => void
  /** Called with the meeting id by the Join button; without it no button is rendered. */
  onJoin?: (meetingId: string) => void
}
