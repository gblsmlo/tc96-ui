import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsIntegration6Labels } from './types'

export const defaultSettingsIntegration6Labels: SettingsIntegration6Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the integrations',
  loading: 'Loading integrations',
  connect: 'Connect',
  connectAction: (name) => `Connect ${name}`,
  description: 'Connect tools and pause each integration when you need to.',
  disconnect: 'Disconnect',
  disconnectAction: (name) => `Disconnect ${name}`,
  emptyDescription: 'The available integrations appear here.',
  emptyTitle: 'No integrations available',
  enableAction: (name) => `Enable ${name}`,
  title: 'Integration gallery',
}
