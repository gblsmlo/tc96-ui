import { defaultSettingsLoadLabels } from '../../shared/labels'
import type {
  SettingsCatalog8AccountType,
  SettingsCatalog8Labels,
} from './types'

const accountTypeLabels: Record<SettingsCatalog8AccountType, string> = {
  bank: 'Bank',
  cash: 'Cash',
}

export const defaultSettingsCatalog8Labels: SettingsCatalog8Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the accounts',
  loading: 'Loading accounts',
  accountType: (type) => accountTypeLabels[type],
  actions: (name) => `Actions for ${name}`,
  archive: 'Archive',
  archived: 'Archived',
  default: 'Default',
  description:
    'Banks and cash registers where entries are settled. New entries start on the default account.',
  edit: 'Edit',
  emptyDescription: 'Create an account to start recording entries.',
  emptyTitle: 'No accounts yet',
  makeDefault: 'Make default',
  newAccount: 'New account',
  opening: (type, balance, date) =>
    `${type} · Opens with ${balance} on ${date}`,
  restore: 'Restore',
  title: 'Accounts',
}
