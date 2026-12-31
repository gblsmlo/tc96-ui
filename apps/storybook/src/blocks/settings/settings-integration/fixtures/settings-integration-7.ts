import {
  cursorLogo,
  googleLogo,
  resendLogo,
  slackLogo,
  stripeLogo,
} from './app-logos.ts'

export const connectors = [
  {
    actionLabel: 'Configurar',
    description: 'Sincroniza e-mails e reuniões com os leads.',
    id: 'google-workspace',
    name: 'Google Workspace',
    logo: googleLogo,
    status: 'connected',
  },
  {
    actionLabel: 'Configurar',
    description: 'Envia avisos de leads e tarefas para um canal.',
    id: 'slack',
    name: 'Slack',
    logo: slackLogo,
    status: 'connected',
  },
  {
    actionLabel: 'Instalar',
    description: 'Dispara e-mails transacionais a partir das automações.',
    id: 'resend',
    name: 'Resend',
    logo: resendLogo,
    status: 'available',
  },
  {
    actionLabel: 'Instalar',
    description: 'Cria cobranças e concilia pagamentos recebidos.',
    id: 'stripe',
    name: 'Stripe',
    logo: stripeLogo,
    status: 'available',
  },
  {
    actionLabel: 'Testar',
    description: 'Resume conversas e sugere próximos passos com IA.',
    id: 'cursor',
    name: 'Cursor',
    logo: cursorLogo,
    status: 'preview',
  },
] as const
