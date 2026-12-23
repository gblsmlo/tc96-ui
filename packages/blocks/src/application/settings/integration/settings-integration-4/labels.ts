import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsIntegration4Labels } from './types'

export const defaultSettingsIntegration4Labels: SettingsIntegration4Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the connections',
  loading: 'Loading connections',
  actions: (name) => `Actions for ${name}`,
  connected: 'Connected',
  description: 'Apps connected to your workspace, grouped by type.',
  disconnect: 'Disconnect',
  emptyDescription: 'The connections you create appear here.',
  emptyTitle: 'No connections',
  manage: 'Manage',
  newConnection: 'New connection',
  review: 'Needs review',
  sync: 'Sync',
  title: 'Connections',
}
