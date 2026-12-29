import { stateLabels } from '@tc96/primitives/lib/vocabulary'
import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAccount5Labels } from './types'

export const defaultSettingsAccount5Labels: SettingsAccount5Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the credits',
  loading: 'Loading credits',
  autoReloadOff: 'Buys credits for you when the balance runs low.',
  autoReloadRule: (threshold, target) =>
    `When the balance reaches ${threshold}, brings it back to ${target}.`,
  autoReloadTitle: 'Auto-reload',
  balance: 'Balance',
  buyCredits: 'Buy credits',
  columnAmount: 'Amount',
  columnDate: 'Granted',
  columnExpires: 'Expires',
  columnRemaining: 'Remaining',
  description: 'Prepaid credit that pays for usage.',
  edit: 'Edit',
  editAutoReload: 'Edit auto-reload',
  emptyDescription: 'Grants appear here after the first purchase.',
  emptyTitle: 'No credit grants yet',
  expired: stateLabels.expired,
  grantsTitle: 'Credit grants',
  monthlyLimitDescription: 'The most auto-reload may buy in a month.',
  monthlyLimitTitle: 'Monthly limit',
  noExpiry: 'Never',
  title: 'Credits',
}
