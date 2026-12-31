import { GlobeIcon, TerminalWindowIcon } from '@phosphor-icons/react'
import type { StatusType } from '@tc96/patterns'

export const serverBadges = {
  failed: 'error',
  offline: 'default',
  online: 'success',
} satisfies Record<string, StatusType>

export const transportIcons = { http: GlobeIcon, stdio: TerminalWindowIcon }

export const mcpServers: {
  enabled: boolean
  id: string
  name: string
  status: keyof typeof serverBadges
  tools: number
  transport: keyof typeof transportIcons
}[] = [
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
