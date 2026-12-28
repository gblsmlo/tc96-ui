import type { StatusType } from '@tc96/patterns/status-badge/core'

/** `outline` and `secondary` are for a category or a tag; the others are the types of a status. */
export type CardBadgeTone =
  'outline' | 'secondary' | Exclude<StatusType, 'default'>

export interface CardBadgeData {
  label: string
  tone?: CardBadgeTone
}

export interface WidgetPerson {
  /** Initials shown without an image; derived from `label` when omitted. */
  fallback?: string
  id: string
  imageUrl?: string
  /** Name read by screen readers. */
  label: string
}
