import type { SettingsLoadLabels, SettingsLoadProps } from '../../shared/types'

/** The kind of device of a session; it picks the icon of its row. */
export type SettingsSecurity3Device = 'desktop' | 'mobile' | 'tablet'

/** One session signed in to the account. */
export interface SettingsSecurity3Session {
  /** Browser or app of the session. */
  browser: string
  /** The session of this device: it shows a badge and has no revoke button. */
  current?: boolean
  /** Picks the icon of the row. */
  device: SettingsSecurity3Device
  /** Identifies the session in the callbacks. */
  id: string
  /**
   * When the session was last active, already formatted for display. Not shown
   * on the current session.
   */
  lastActive?: string
  /** Where the session signed in from. */
  location?: string
  /** Operating system of the device. */
  system: string
}

/** The texts of the block; every key has an English default. */
export interface SettingsSecurity3Labels extends SettingsLoadLabels {
  current: string
  description: string
  emptyDescription: string
  emptyTitle: string
  lastActive: (when: string) => string
  revoke: string
  revokeSession: (name: string) => string
  sessionTitle: (browser: string, system: string) => string
  signOutOthers: string
  title: string
}

/** Props of SettingsSecurity3. */
export interface SettingsSecurity3Props extends SettingsLoadProps {
  /** Merged into the root element's classes. */
  className?: string
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels?: Partial<SettingsSecurity3Labels>
  /**
   * Called with the session id when its revoke button is clicked. Without it
   * the buttons are not rendered.
   */
  onRevoke?: (sessionId: string) => void
  /**
   * Called when the header button is clicked. The button renders only with it
   * and with at least one session that is not the current one.
   */
  onSignOutOthers?: () => void
  /** The sessions, one row each. An empty list shows the empty state. */
  sessions: SettingsSecurity3Session[]
}
