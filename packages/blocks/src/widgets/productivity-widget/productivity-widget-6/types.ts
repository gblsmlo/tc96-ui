import type { AvatarStackPerson } from '@tc96/patterns/widgets/shared/avatar-stack'
import type { ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'
import type { CardBadgeData, CardMenuAction } from '../../shared/types'

export interface ProductivityWidget6Meeting {
  description?: string
  duration: string
  id: string
  people?: readonly AvatarStackPerson[]
  providerIcon?: ReactNode
  tag?: CardBadgeData
  time: string
  title: string
}

/** Texts of `ProductivityWidget6`; every key has an English default. */
export interface ProductivityWidget6Labels extends WidgetLoadLabels {
  emptyDescription: string
  emptyTitle: string
  heading: string
  join: string
  joinTo: (title: string) => string
  more: (title: string) => string
  people: string
  title: string
}

/** Props of `ProductivityWidget6`; `pending`, `error` and `onRetry` come from `WidgetLoadProps`. */
export interface ProductivityWidget6Props extends WidgetLoadProps {
  /** Entries of the menu on each card; the menu needs both `actions` and `onActionSelect`. */
  actions?: readonly CardMenuAction[]
  /** Extra classes merged into the root element. */
  className?: string
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<ProductivityWidget6Labels>
  /** Meetings in display order; an empty list renders the empty state. */
  meetings: readonly ProductivityWidget6Meeting[]
  /** Called with the meeting id and the chosen action id. */
  onActionSelect?: (meetingId: string, actionId: string) => void
  /** Called with the meeting id by the Join button; without it no button is rendered. */
  onJoin?: (meetingId: string) => void
}
