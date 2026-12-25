/** One item of a row menu. */
export interface SettingsRowAction {
  /** Renders the item with the destructive variant. */
  destructive?: boolean
  /** Identifies the item in `onAction`. */
  id: string
  /** Text of the menu item. */
  label: string
}

/** One choice of a select. */
export interface SettingsOption {
  /** Text of the choice. */
  label: string
  /** Value reported when the choice is picked. */
  value: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsLoadLabels {
  errorDescription: string
  errorTitle: string
  loading: string
  retry: string
}

/** Props of SettingsLoad. */
export interface SettingsLoadProps {
  /**
   * Replaces the content with the error state (`role="alert"`). `pending` wins
   * over it.
   */
  error?: boolean
  /**
   * Called when the retry button of the error state is clicked. Without it the
   * button is not rendered.
   */
  onRetry?: () => void
  /**
   * Replaces the content with the loading skeleton, an `output` named by
   * `labels.loading`. Wins over `error`.
   */
  pending?: boolean
}

/** The logo of an integration, drawn from inline SVG markup. */
export interface SettingsAppLogoData {
  /** SVG markup, encoded into a data URL and shown at 24 px. */
  svg: string
  /** Title of the logo. */
  title?: string
}
