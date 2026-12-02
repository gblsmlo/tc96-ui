export interface ListLoadLabels {
  errorDescription: string
  errorTitle: string
  loading: string
  retry: string
}

export interface ListLoadProps {
  /** Renders the error surface with a retry action. */
  error?: boolean
  /** Called by the retry action of the error surface. */
  onRetry?: () => void
  /** Renders the skeleton; it wins over `error` and an empty list. */
  pending?: boolean
}
