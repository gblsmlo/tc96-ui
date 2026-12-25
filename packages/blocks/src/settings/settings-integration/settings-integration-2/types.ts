import type {
  SettingsAppLogoData,
  SettingsLoadLabels,
  SettingsLoadProps,
} from '../../shared/types'
/** Connection state of an app; each maps to a badge and a button. */
export type SettingsIntegration2Status = 'connected' | 'disconnected' | 'error'

/** An app that can be connected to the workspace. */
export interface SettingsIntegration2App {
  /** Logo of the app; the initials of its name are shown when omitted. */
  logo?: SettingsAppLogoData
  /** Secondary text shown under the app. */
  description: string
  /** Identifies the app in the callbacks. */
  id: string
  /** Name shown for the app. */
  name: string
  /**
   * Connection state: connected shows Desconectar, disconnected Conectar and
   * error Reconectar.
   */
  status: SettingsIntegration2Status
}

/** The texts of the block; every key has an English default. */
export interface SettingsIntegration2Labels extends SettingsLoadLabels {
  connect: string
  connectAction: (name: string) => string
  connected: string
  description: string
  disconnect: string
  disconnectAction: (name: string) => string
  disconnected: string
  emptyDescription: string
  emptyTitle: string
  error: string
  reconnect: string
  reconnectAction: (name: string) => string
  title: string
}

/** Props of SettingsIntegration2. */
export interface SettingsIntegration2Props extends SettingsLoadProps {
  /** The apps to list. An empty list shows the empty state. */
  apps: SettingsIntegration2App[]
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsIntegration2Labels>
  /** Called with the app id when its connect or reconnect button is clicked. */
  onConnect?: (appId: string) => void
  /** Called with the app id when its disconnect button is clicked. */
  onDisconnect?: (appId: string) => void
}
