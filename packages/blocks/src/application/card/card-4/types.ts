import type { AvatarStackPerson } from '@tc96/patterns/widgets/shared/avatar-stack'
import type { CardLoadLabels, CardLoadProps } from '../shared/types'

export interface Card4Meeting {
  attendees: readonly AvatarStackPerson[]
  duration: string
  id: string
  timeRange: string
  title: string
}

/** Texts of `Card4`; every key has an English default. */
export interface Card4Labels extends CardLoadLabels {
  attendees: (title: string) => string
  emptyDescription: string
  emptyTitle: string
  join: string
  joinMeeting: (title: string) => string
  title: string
}

/** Props of `Card4`; `pending`, `error` and `onRetry` come from the shared card load state. */
export interface Card4Props extends CardLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<Card4Labels>
  /** How many attendee avatars show before the stack collapses into a count. Defaults to 4. */
  maxAttendees?: number
  /** Meetings in display order; an empty list renders the empty state. */
  meetings: readonly Card4Meeting[]
  /** Called with the meeting id by the Join button; without it no button is rendered. */
  onJoin?: (meetingId: string) => void
}
