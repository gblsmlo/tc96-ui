import type { SettingsAgent7Skill } from '@tc96/blocks/settings/settings-agent/settings-agent-7'

export const settingsAgent7Skills: SettingsAgent7Skill[] = [
  {
    enabled: true,
    id: 'classify',
    name: 'Classificar tickets',
    source: 'workspace',
    version: '2.1.0',
  },
  {
    enabled: true,
    id: 'tone',
    name: 'Tom de voz da marca',
    source: 'workspace',
    updateVersion: '1.5.0',
    version: '1.4.2',
  },
  {
    enabled: true,
    id: 'refund',
    name: 'Política de reembolso',
    source: 'repository',
    sourceName: 'acme/support-skills',
    version: '1.0.3',
  },
  {
    enabled: true,
    id: 'summarize',
    name: 'Resumir conversas longas',
    source: 'marketplace',
    updateVersion: '3.3.0',
    version: '3.2.1',
  },
  {
    enabled: false,
    id: 'translate',
    name: 'Traduzir respostas',
    source: 'marketplace',
    version: '1.8.0',
  },
]
