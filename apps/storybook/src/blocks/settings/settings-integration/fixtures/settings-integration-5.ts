import { linearLogo, slackLogo, stripeLogo } from './app-logos.ts'

export const eventApps = [
  {
    channels: [
      {
        description: 'Avisa quando um workflow termina.',
        enabled: true,
        id: 'workflow-runs',
        label: 'Execuções de workflow',
      },
      {
        description: 'Avisa quando uma cobrança é recusada.',
        enabled: false,
        id: 'failed-payments',
        label: 'Pagamentos com falha',
      },
    ],
    connected: true,
    description: 'Envia avisos dos eventos escolhidos para um canal.',
    id: 'slack',
    name: 'Slack',
    logo: slackLogo,
  },
  {
    connected: true,
    description: 'Cria cobranças e concilia pagamentos recebidos.',
    id: 'stripe',
    name: 'Stripe',
    logo: stripeLogo,
  },
  {
    connected: false,
    description: 'Cria tarefas a partir de eventos do espaço de trabalho.',
    id: 'linear',
    name: 'Linear',
    logo: linearLogo,
  },
]
