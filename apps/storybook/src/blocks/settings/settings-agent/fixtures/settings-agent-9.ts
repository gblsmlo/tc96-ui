import githubLogo from '@thesvg/icons/github'
import linearLogo from '@thesvg/icons/linear'
import notionLogo from '@thesvg/icons/notion'
import slackLogo from '@thesvg/icons/slack'
import zendeskLogo from '@thesvg/icons/zendesk'

export const appPermissions = [
  { label: 'Leitura', value: 'read' },
  { label: 'Leitura e escrita', value: 'write' },
  { label: 'Perguntar antes', value: 'ask' },
]

export const agentApps = [
  {
    description: 'Lê, classifica e responde os tickets.',
    enabled: true,
    id: 'zendesk',
    logo: zendeskLogo,
    name: 'Zendesk',
    permission: 'write',
  },
  {
    description: 'Avisa os canais de suporte sobre urgências.',
    enabled: true,
    id: 'slack',
    logo: slackLogo,
    name: 'Slack',
    permission: 'ask',
  },
  {
    description: 'Consulta os roteiros de atendimento.',
    enabled: true,
    id: 'notion',
    logo: notionLogo,
    name: 'Notion',
    permission: 'read',
  },
  {
    description: 'Abre issues para os erros confirmados.',
    enabled: true,
    id: 'linear',
    logo: linearLogo,
    name: 'Linear',
    permission: 'ask',
  },
  {
    description: 'Procura a causa de um erro no código.',
    enabled: false,
    id: 'github',
    logo: githubLogo,
    name: 'GitHub',
    permission: 'read',
  },
]
