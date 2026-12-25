import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsIntegration7Labels } from './types'

export const defaultSettingsIntegration7Labels: SettingsIntegration7Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the connectors',
  loading: 'Loading connectors',
  action: (name, actionLabel) => `${actionLabel} ${name}`,
  available: 'Available',
  build: 'Create connector',
  connected: 'Connected',
  description:
    'Configure the connectors or install new ones for your workspace.',
  emptyDescription: 'The available connectors appear here.',
  emptyTitle: 'No connectors available',
  preview: 'Preview',
  title: 'Connectors',
}
