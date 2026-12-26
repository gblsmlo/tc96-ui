export type CardBadgeTone =
  'error' | 'info' | 'outline' | 'secondary' | 'success' | 'warning'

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
