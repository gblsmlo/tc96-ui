import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAccount4Labels } from './types'

export const defaultSettingsAccount4Labels: SettingsAccount4Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the account',
  loading: 'Loading account',
  accountDescription: 'Access details and sessions of your account.',
  accountTitle: 'Account',
  deleteAccount: 'Delete account',
  deleteAccountDescription:
    'Removes your account and your access to every workspace',
  deleteAccountTitle: 'Delete account',
  emailDescription: 'Used to sign in and to receive notifications',
  emailInvalid: 'Enter a valid email.',
  emailLabel: 'Email',
  emailSave: 'Save',
  emailTitle: 'Email',
  sessionsDescription: (count) =>
    `Signed in on ${count} ${count === 1 ? 'device' : 'devices'}`,
  sessionsTitle: 'Sessions',
  signOutEverywhere: 'Sign out of all devices',
}
