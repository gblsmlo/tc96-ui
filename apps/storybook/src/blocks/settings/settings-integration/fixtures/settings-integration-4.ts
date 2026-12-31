import {
  googleCalendarLogo,
  googleDriveLogo,
  notionLogo,
  slackLogo,
  whatsappLogo,
} from './app-logos.ts'

export const connectionGroups = [
  {
    apps: [
      {
        description: 'Avisos de leads e tarefas em canais.',
        id: 'slack',
        name: 'Slack',
        logo: slackLogo,
        status: 'connected',
      },
      {
        description: 'Mensagens de clientes pelo WhatsApp Business.',
        id: 'whatsapp',
        name: 'WhatsApp Business',
        logo: whatsappLogo,
        status: 'review',
      },
    ],
    id: 'communication',
    title: 'Comunicação',
  },
  {
    apps: [
      {
        description: 'Documentos e anexos dos negócios.',
        id: 'google-drive',
        name: 'Google Drive',
        logo: googleDriveLogo,
        status: 'connected',
      },
      {
        description: 'Tarefas sincronizadas com o pipeline.',
        id: 'notion',
        name: 'Notion',
        logo: notionLogo,
        status: 'connected',
      },
    ],
    id: 'collaboration',
    title: 'Colaboração',
  },
  {
    apps: [
      {
        description: 'Reuniões agendadas direto na agenda do time.',
        id: 'google-calendar',
        name: 'Google Calendar',
        logo: googleCalendarLogo,
        status: 'review',
      },
    ],
    id: 'scheduling',
    title: 'Agendamento',
  },
] as const
