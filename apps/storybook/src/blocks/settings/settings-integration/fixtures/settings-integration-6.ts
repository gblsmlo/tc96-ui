import {
  googleLogo,
  linearLogo,
  notionLogo,
  resendLogo,
  slackLogo,
  stripeLogo,
} from './app-logos.ts'

export const galleryApps = [
  {
    connected: true,
    description: 'Sincroniza e-mails e reuniões com os leads.',
    enabled: true,
    id: 'google-workspace',
    name: 'Google Workspace',
    logo: googleLogo,
  },
  {
    connected: true,
    description: 'Envia avisos de leads e tarefas para um canal.',
    enabled: false,
    id: 'slack',
    name: 'Slack',
    logo: slackLogo,
  },
  {
    connected: false,
    description: 'Cria cobranças e concilia pagamentos recebidos.',
    enabled: false,
    id: 'stripe',
    name: 'Stripe',
    logo: stripeLogo,
  },
  {
    connected: false,
    description: 'Registra reuniões e anotações no histórico do cliente.',
    enabled: false,
    id: 'notion',
    name: 'Notion',
    logo: notionLogo,
  },
  {
    connected: true,
    description: 'Dispara e-mails transacionais a partir dos eventos.',
    enabled: true,
    id: 'resend',
    name: 'Resend',
    logo: resendLogo,
  },
  {
    connected: false,
    description: 'Abre tarefas de acompanhamento a partir das negociações.',
    enabled: false,
    id: 'linear',
    name: 'Linear',
    logo: linearLogo,
  },
]
