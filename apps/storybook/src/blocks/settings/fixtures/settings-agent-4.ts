import type { SettingsAgent4Variable } from '@tc96/blocks/settings/settings-agent/settings-agent-4'

export const settingsAgent4Variables: SettingsAgent4Variable[] = [
  {
    id: 'linear-api-key',
    key: 'LINEAR_API_KEY',
    secret: true,
    value: 'valor-de-exemplo-linear',
  },
  {
    id: 'zendesk-token',
    key: 'ZENDESK_TOKEN',
    secret: true,
    value: 'valor-de-exemplo-zendesk',
  },
  {
    id: 'zendesk-subdomain',
    key: 'ZENDESK_SUBDOMAIN',
    value: 'acme-suporte',
  },
  { id: 'log-level', key: 'LOG_LEVEL', value: 'debug' },
  {
    id: 'knowledge-base-url',
    key: 'KNOWLEDGE_BASE_URL',
    value: 'https://ajuda.acme.com/api/v2',
  },
  { id: 'tz', key: 'TZ', value: 'America/Sao_Paulo' },
]
