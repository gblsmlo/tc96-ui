import { googleLogo, slackLogo, stripeLogo } from './app-logos.ts'

export const connectedApps = [
  {
    description: 'Sincroniza e-mails e reuniões com os leads.',
    id: 'google-workspace',
    name: 'Google Workspace',
    logo: googleLogo,
    status: 'connected',
  },
  {
    description: 'Envia avisos de leads e tarefas para um canal.',
    id: 'slack',
    name: 'Slack',
    logo: slackLogo,
    status: 'disconnected',
  },
  {
    description: 'Cria cobranças e concilia pagamentos recebidos.',
    id: 'stripe',
    name: 'Stripe',
    logo: stripeLogo,
    status: 'error',
  },
] as const
