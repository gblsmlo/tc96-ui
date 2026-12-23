import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsIntegration2Labels } from './types'

export const defaultSettingsIntegration2Labels: SettingsIntegration2Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the apps',
  loading: 'Loading apps',
  connect: 'Connect',
  connectAction: (name) => `Connect ${name}`,
  connected: 'Connected',
  description: 'Manage the apps connected to your workspace.',
  disconnect: 'Disconnect',
  disconnectAction: (name) => `Disconnect ${name}`,
  disconnected: 'Disconnected',
  emptyDescription: 'The apps available to connect appear here.',
  emptyTitle: 'No apps available',
  error: 'Error',
  reconnect: 'Reconnect',
  reconnectAction: (name) => `Reconnect ${name}`,
  title: 'Connected apps',
}
