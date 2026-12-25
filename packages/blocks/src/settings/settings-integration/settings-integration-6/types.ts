import type {
  SettingsAppLogoData,
  SettingsLoadLabels,
  SettingsLoadProps,
} from '../../shared/types'

/** A tool of the gallery. */
export interface SettingsIntegration6App {
  /** Logo of the app; the initials of its name are shown when omitted. */
  logo?: SettingsAppLogoData
  /** Whether the app is connected; decides the button. */
  connected: boolean
  /** Secondary text shown under the app. */
  description: string
  /** Whether the connected app is running; drives its switch. */
  enabled: boolean
  /** Identifies the app in the callbacks. */
  id: string
  /** Name shown for the app. */
  name: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsIntegration6Labels extends SettingsLoadLabels {
  connect: string
  connectAction: (name: string) => string
  description: string
  disconnect: string
  disconnectAction: (name: string) => string
  emptyDescription: string
  emptyTitle: string
  enableAction: (name: string) => string
  title: string
}

/** Props of SettingsIntegration6. */
export interface SettingsIntegration6Props extends SettingsLoadProps {
  /** The apps to show as cards. An empty list shows the empty state. */
  apps: SettingsIntegration6App[]
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsIntegration6Labels>
  /** Called with the app id when its connect button is clicked. */
  onConnect?: (appId: string) => void
  /** Called with the app id when its disconnect button is clicked. */
  onDisconnect?: (appId: string) => void
  /** Called with the app id and the next value when its switch is toggled. */
  onEnabledChange?: (appId: string, enabled: boolean) => void
}
