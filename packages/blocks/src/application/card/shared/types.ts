export type CardBadgeTone =
  | 'error'
  | 'info'
  | 'outline'
  | 'secondary'
  | 'success'
  | 'warning'

export interface CardBadgeData {
  label: string
  tone?: CardBadgeTone
}

export interface CardLoadLabels {
  errorDescription: string
  errorTitle: string
  loading: string
  retry: string
}

export interface CardLoadProps {
  /** Renders the error surface with its retry button; `pending` takes precedence. */
  error?: boolean
  /** Called by the retry button of the error surface; without it the button is not rendered. */
  onRetry?: () => void
  /** Renders the skeleton in place of the content; wins over `error`. */
  pending?: boolean
}

export interface CardMenuAction {
  id: string
  label: string
}
