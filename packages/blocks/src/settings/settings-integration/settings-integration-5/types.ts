import type {
  SettingsAppLogoData,
  SettingsLoadLabels,
  SettingsLoadProps,
} from '../../shared/types'

/** An event channel of an app. */
export interface SettingsIntegration5Channel {
  /** Secondary text shown under the channel. */
  description?: string
  /** Whether the app receives the channel; drives its switch. */
  enabled: boolean
  /** Identifies the channel in the callbacks. */
  id: string
  /** Text shown for the channel. */
  label: string
}

/** An app with the event channels it can receive. */
export interface SettingsIntegration5App {
  /** Logo of the app; the initials of its name are shown when omitted. */
  logo?: SettingsAppLogoData
  /** The channels of the app, shown as switches while it is connected. */
  channels?: SettingsIntegration5Channel[]
  /**
   * Whether the app is connected; decides the button and whether the channels
   * show.
   */
  connected: boolean
  /** Secondary text shown under the app. */
  description: string
  /** Identifies the app in the callbacks. */
  id: string
  /** Name shown for the app. */
  name: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsIntegration5Labels extends SettingsLoadLabels {
  channelAction: (appName: string, channelLabel: string) => string
  connect: string
  connectAction: (name: string) => string
  description: string
  disconnect: string
  disconnectAction: (name: string) => string
  emptyDescription: string
  emptyTitle: string
  title: string
}

/** Props of SettingsIntegration5. */
export interface SettingsIntegration5Props extends SettingsLoadProps {
  /** The apps to list. An empty list shows the empty state. */
  apps: SettingsIntegration5App[]
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsIntegration5Labels>
  /**
   * Called with the app id, the channel id and the next value when a channel
   * switch is toggled.
   */
  onChannelChange?: (appId: string, channelId: string, enabled: boolean) => void
  /** Called with the app id when its connect button is clicked. */
  onConnect?: (appId: string) => void
  /** Called with the app id when its disconnect button is clicked. */
  onDisconnect?: (appId: string) => void
}
