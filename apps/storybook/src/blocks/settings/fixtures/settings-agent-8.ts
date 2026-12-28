import type { SettingsAgent8Server } from '@tc96/blocks/settings/settings-agent/settings-agent-8'

export const settingsAgent8Servers: SettingsAgent8Server[] = [
  {
    enabled: true,
    id: 'zendesk-tickets',
    name: 'zendesk-tickets',
    status: 'online',
    tools: 12,
    transport: 'http',
  },
  {
    enabled: true,
    id: 'help-center-docs',
    name: 'help-center-docs',
    status: 'failed',
    tools: 4,
    transport: 'stdio',
  },
  {
    enabled: true,
    id: 'customer-database',
    name: 'customer-database',
    status: 'online',
    tools: 7,
    transport: 'stdio',
  },
  {
    enabled: true,
    id: 'linear-issues',
    name: 'linear-issues',
    status: 'online',
    tools: 18,
    transport: 'http',
  },
  {
    enabled: false,
    id: 'status-page',
    name: 'status-page',
    status: 'offline',
    tools: 1,
    transport: 'http',
  },
]
