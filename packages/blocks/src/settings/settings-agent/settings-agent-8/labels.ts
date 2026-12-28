import { stateLabels } from '@tc96/core/vocabulary'
import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsAgent8Labels } from './types'

export const defaultSettingsAgent8Labels: SettingsAgent8Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the MCP servers',
  loading: 'Loading MCP servers',
  actions: (name) => `Actions for ${name}`,
  add: 'Add server',
  description: 'Servers that give the agent tools and data.',
  edit: 'Edit',
  emptyDescription: 'Add a server to give the agent more tools.',
  emptyTitle: 'No MCP servers yet',
  reconnect: 'Reconnect',
  remove: 'Remove',
  status: {
    failed: stateLabels.failed,
    offline: stateLabels.offline,
    online: stateLabels.online,
  },
  title: 'MCP servers',
  toolCount: (count) => (count === 1 ? '1 tool' : `${count} tools`),
  transports: { http: 'http', stdio: 'stdio' },
}
