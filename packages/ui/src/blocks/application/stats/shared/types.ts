export interface StatsAction {
  destructive?: boolean
  id: string
  label: string
}

export interface StatsLoadLabels {
  errorDescription: string
  errorTitle: string
  loading: string
  retry: string
}

export interface StatsLoadProps {
  /**
   * Shows the error surface with a retry action in place of the content; wins
   * over the empty state.
   */
  error?: boolean
  /**
   * Called when the retry button is pressed; without it the button is not
   * rendered.
   */
  onRetry?: () => void
  /** Shows the loading skeleton in place of the content; wins over `error`. */
  pending?: boolean
}
