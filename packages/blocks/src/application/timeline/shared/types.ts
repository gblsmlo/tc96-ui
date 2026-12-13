/** Badge tone a timeline entry may show. */
export type TimelineTone =
  | 'error'
  | 'info'
  | 'outline'
  | 'secondary'
  | 'success'
  | 'warning'

/** A status badge of a timeline entry. */
export interface TimelineBadgeData {
  /** Text of the badge. */
  label: string
  /** Badge tone; defaults to `secondary`. */
  tone?: TimelineTone
}
