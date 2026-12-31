import {
  BuildingsIcon,
  GitBranchIcon,
  StorefrontIcon,
} from '@phosphor-icons/react'

export const skillSourceIcons = {
  marketplace: StorefrontIcon,
  repository: GitBranchIcon,
  workspace: BuildingsIcon,
}

export const agentSkills: {
  enabled: boolean
  id: string
  name: string
  repository?: string
  source: keyof typeof skillSourceIcons
  updateVersion?: string
  version: string
}[] = [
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
    repository: 'acme/support-skills',
    source: 'repository',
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
