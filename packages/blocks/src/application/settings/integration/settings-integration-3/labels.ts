import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsIntegration3Labels } from './types'

export const defaultSettingsIntegration3Labels: SettingsIntegration3Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the keys',
  loading: 'Loading keys',
  actions: (name) => `Actions for ${name}`,
  columnActions: 'Actions',
  columnCreated: 'Created on',
  columnLastUsed: 'Last used',
  columnName: 'Name',
  columnStatus: 'Active',
  columnToken: 'Token',
  copy: (name) => `Copy token of ${name}`,
  description: 'Keys to access the API of your account.',
  emptyDescription: 'Create a key to access the API.',
  emptyTitle: 'No keys yet',
  neverUsed: 'Never used',
  newKey: 'New key',
  revoke: 'Revoke',
  rotate: 'Rotate',
  status: (name) => `Enable ${name}`,
  title: 'API keys',
}
