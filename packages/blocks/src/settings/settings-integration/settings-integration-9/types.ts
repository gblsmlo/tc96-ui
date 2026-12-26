import type {
  SettingsAppLogoData,
  SettingsLoadLabels,
  SettingsLoadProps,
} from '../../shared/types'

/** A problem of the connection that asks for attention. */
export type SettingsIntegration9Status = 'error' | 'review'

/** Action ids that `onAction` reports. */
export type SettingsIntegration9Action = 'sync' | 'manage'

/** An app that can be connected. */
export interface SettingsIntegration9App {
  /** Whether the app is connected; drives its switch. */
  connected: boolean
  /** Logo of the app; the initials of its name are shown when omitted. */
  logo?: SettingsAppLogoData
  /** Secondary text shown under the app. */
  description: string
  /** Identifies the app in the callbacks. */
  id: string
  /** Name shown for the app. */
  name: string
  /** Shows the review or the error badge; no badge when omitted. */
  status?: SettingsIntegration9Status
}

/** A group of apps under a title, for example a type of tool. */
export interface SettingsIntegration9Section {
  /** The apps of the section, in order. */
  apps: SettingsIntegration9App[]
  /** Identifies the section in the callbacks. */
  id: string
  /** Title of the section. */
  title: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsIntegration9Labels extends SettingsLoadLabels {
  actions: (name: string) => string
  connection: (name: string) => string
  description: string
  emptyDescription: string
  emptyTitle: string
  error: string
  manage: string
  newConnection: string
  review: string
  sync: string
  title: string
}

/** Props of SettingsIntegration9. */
export interface SettingsIntegration9Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsIntegration9Labels>
  /**
   * Called with the app id and the next value when its switch is toggled.
   * Without it the switches are disabled.
   */
  onConnectedChange?: (appId: string, connected: boolean) => void
  /** Called with the app id and the action picked in its row menu. */
  onAction?: (appId: string, action: SettingsIntegration9Action) => void
  /**
   * Called when the create button is clicked. Without it the button is not
   * rendered.
   */
  onCreate?: () => void
  /** The sections, in order. An empty list shows the empty state. */
  sections: SettingsIntegration9Section[]
}
