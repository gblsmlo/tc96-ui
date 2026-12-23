import type {
  SettingsAppLogoData,
  SettingsLoadLabels,
  SettingsLoadProps,
} from '../../shared/types'

/** Connection state of an app: connected or needing review. */
export type SettingsIntegration4Status = 'connected' | 'review'

/** Action ids that `onAction` reports. */
export type SettingsIntegration4Action = 'sync' | 'manage' | 'disconnect'

/** A connected app. */
export interface SettingsIntegration4App {
  /** Logo of the app; the initials of its name are shown when omitted. */
  logo?: SettingsAppLogoData
  /** Secondary text shown under the app. */
  description: string
  /** Identifies the app in the callbacks. */
  id: string
  /** Name shown for the app. */
  name: string
  /**
   * Shows the connected badge, or the review badge when the app needs
   * attention.
   */
  status: SettingsIntegration4Status
}

/** A group of apps under a title, for example a type of tool. */
export interface SettingsIntegration4Section {
  /** The apps of the section, in order. */
  apps: SettingsIntegration4App[]
  /** Identifies the section in the callbacks. */
  id: string
  /** Title of the section. */
  title: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsIntegration4Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  connected: string
  description: string
  disconnect: string
  emptyDescription: string
  emptyTitle: string
  manage: string
  newConnection: string
  review: string
  sync: string
  title: string
}

/** Props of SettingsIntegration4. */
export interface SettingsIntegration4Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsIntegration4Labels>
  /** Called with the app id and the action picked in its row menu. */
  onAction?: (appId: string, action: SettingsIntegration4Action) => void
  /**
   * Called when the create button is clicked. Without it the button is not
   * rendered.
   */
  onCreate?: () => void
  /** The sections, in order. An empty list shows the empty state. */
  sections: SettingsIntegration4Section[]
}
