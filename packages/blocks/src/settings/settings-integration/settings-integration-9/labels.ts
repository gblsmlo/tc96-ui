import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsIntegration9Labels } from './types'

export const defaultSettingsIntegration9Labels: SettingsIntegration9Labels = {
  ...defaultSettingsLoadLabels,
  error: 'Error',
  errorTitle: 'Could not load the connections',
  loading: 'Loading connections',
  actions: (name) => `Actions for ${name}`,
  connection: (name) => `Connection with ${name}`,
  description: 'Turn on the apps your workspace uses, grouped by type.',
  emptyDescription: 'The connections you create appear here.',
  emptyTitle: 'No connections',
  manage: 'Manage',
  newConnection: 'New connection',
  review: 'Needs review',
  sync: 'Sync',
  title: 'Connections',
}
