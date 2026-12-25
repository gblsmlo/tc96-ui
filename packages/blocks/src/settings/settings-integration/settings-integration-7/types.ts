import type {
  SettingsAppLogoData,
  SettingsLoadLabels,
  SettingsLoadProps,
} from '../../shared/types'

/** Availability of a connector: available, connected or in preview. */
export type SettingsIntegration7Status = 'available' | 'connected' | 'preview'

/** A connector. */
export interface SettingsIntegration7App {
  /** Logo of the connector; the initials of its name are shown when omitted. */
  logo?: SettingsAppLogoData
  /** Text of the connector button, already worded (for example Instalar). */
  actionLabel: string
  /** Secondary text shown under the app. */
  description: string
  /** Identifies the app in the callbacks. */
  id: string
  /** Name shown for the app. */
  name: string
  /** Availability, shown as a badge. */
  status: SettingsIntegration7Status
}

/** The texts of the block; every key has an English default. */
export interface SettingsIntegration7Labels extends SettingsLoadLabels {
  action: (name: string, actionLabel: string) => string
  available: string
  build: string
  connected: string
  description: string
  emptyDescription: string
  emptyTitle: string
  preview: string
  title: string
}

/** Props of SettingsIntegration7. */
export interface SettingsIntegration7Props extends SettingsLoadProps {
  /** The connectors to list. An empty list shows the empty state. */
  apps: SettingsIntegration7App[]
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsIntegration7Labels>
  /** Called with the connector id when its button is clicked. */
  onAction?: (appId: string) => void
  /**
   * Called when the build-connector button is clicked. Without it the button is
   * not rendered.
   */
  onBuild?: () => void
}
