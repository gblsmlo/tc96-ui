import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsSecurity3Labels } from './types'

export const defaultSettingsSecurity3Labels: SettingsSecurity3Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the sessions',
  loading: 'Loading sessions',
  current: 'This device',
  description: 'The devices signed in to your account now.',
  emptyDescription: 'Sessions appear here after a sign in.',
  emptyTitle: 'No active sessions',
  lastActive: (when) => `Last active ${when}`,
  revoke: 'Revoke',
  revokeSession: (name) => `Revoke ${name}`,
  sessionTitle: (browser, system) => `${browser} on ${system}`,
  signOutOthers: 'Sign out other sessions',
  title: 'Active sessions',
}
