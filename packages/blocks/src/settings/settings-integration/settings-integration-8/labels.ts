import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsIntegration8Labels } from './types'

export const defaultSettingsIntegration8Labels: SettingsIntegration8Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the API integrations',
  loading: 'Loading API integrations',
  callsColumn: 'Calls per day',
  copyAction: (name) => `Copy key of ${name}`,
  description: 'Follow the keys and usage of each API integration.',
  emptyDescription: 'API integrations appear here.',
  emptyTitle: 'No API integrations',
  enableAction: (name) => `Enable ${name}`,
  enabledColumn: 'Active',
  integrationColumn: 'Integration',
  keyColumn: 'API key',
  pauseAll: 'Pause all',
  rowsPerPage: 'Rows per page',
  title: 'API integrations',
}
