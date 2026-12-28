import type {
  SettingsAppLogoData,
  SettingsLoadLabels,
  SettingsLoadProps,
  SettingsOption,
} from '../../shared/types'

/** A choice of the permission select. */
export type SettingsAgent9Permission = SettingsOption

/** An app already connected to the workspace that the agent may use. */
export interface SettingsAgent9App {
  /** Text under the name: what the agent does in the app. */
  description?: string
  /** Whether the agent may use the app; drives its switch. */
  enabled: boolean
  /** Identifies the app in the callbacks. */
  id: string
  /** Logo of the app; the initials of its name are shown when omitted. */
  logo?: SettingsAppLogoData
  /** Name of the app. */
  name: string
  /** Value of the permission level; its select shows only while the app is on. */
  permission: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsAgent9Labels extends SettingsLoadLabels {
  description: string
  emptyDescription: string
  emptyTitle: string
  permission: (name: string) => string
  title: string
}

/** Props of SettingsAgent9. */
export interface SettingsAgent9Props extends SettingsLoadProps {
  /** The apps, in order. An empty list shows the empty state. */
  apps: SettingsAgent9App[]
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsAgent9Labels>
  /**
   * Called with the app id and the next value when its switch is toggled.
   * Without it the switches are disabled.
   */
  onEnabledChange?: (appId: string, enabled: boolean) => void
  /**
   * Called with the app id and the permission value when another level is
   * picked. Without it the level is text.
   */
  onPermissionChange?: (appId: string, permission: string) => void
  /** The choices of each permission select, such as read or read and write. */
  permissions: SettingsAgent9Permission[]
}
