import {
  googleCalendarLogo,
  googleDriveLogo,
  notionLogo,
  slackLogo,
  whatsappLogo,
} from './app-logos.ts'

export const switchGroups = [
  {
    apps: [
      {
        connected: true,
        description: 'Avisos de leads e tarefas em canais.',
        id: 'slack',
        name: 'Slack',
        logo: slackLogo,
      },
      {
        connected: true,
        description: 'Mensagens de clientes pelo WhatsApp Business.',
        id: 'whatsapp',
        name: 'WhatsApp Business',
        logo: whatsappLogo,
        status: 'review' as const,
      },
    ],
    id: 'communication',
    title: 'Comunicação',
  },
  {
    apps: [
      {
        connected: true,
        description: 'Documentos e anexos dos negócios.',
        id: 'google-drive',
        name: 'Google Drive',
        logo: googleDriveLogo,
      },
      {
        connected: false,
        description: 'Tarefas sincronizadas com o pipeline.',
        id: 'notion',
        name: 'Notion',
        logo: notionLogo,
      },
    ],
    id: 'collaboration',
    title: 'Colaboração',
  },
  {
    apps: [
      {
        connected: false,
        description: 'Reuniões agendadas direto na agenda do time.',
        id: 'google-calendar',
        name: 'Google Calendar',
        logo: googleCalendarLogo,
        status: 'error' as const,
      },
    ],
    id: 'scheduling',
    title: 'Agendamento',
  },
]
