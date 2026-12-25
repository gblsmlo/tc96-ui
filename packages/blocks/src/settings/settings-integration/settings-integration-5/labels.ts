import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsIntegration5Labels } from './types'

export const defaultSettingsIntegration5Labels: SettingsIntegration5Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the integrations',
  loading: 'Loading integrations',
  channelAction: (appName, channelLabel) => `${channelLabel} in ${appName}`,
  connect: 'Connect',
  connectAction: (name) => `Connect ${name}`,
  description: 'Connect apps and choose which events they receive.',
  disconnect: 'Disconnect',
  disconnectAction: (name) => `Disconnect ${name}`,
  emptyDescription: 'The apps available to connect appear here.',
  emptyTitle: 'No integrations available',
  title: 'Events by integration',
}
