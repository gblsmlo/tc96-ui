import type { SettingsIntegration9Section } from '@tc96/blocks/settings/settings-integration/settings-integration-9'
import googleCalendarLogo from '@thesvg/icons/google-calendar'
import googleDriveLogo from '@thesvg/icons/google-drive'
import notionLogo from '@thesvg/icons/notion'
import slackLogo from '@thesvg/icons/slack'
import whatsappLogo from '@thesvg/icons/whatsapp'

export const settingsIntegration9Sections: SettingsIntegration9Section[] = [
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
        status: 'review',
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
        status: 'error',
      },
    ],
    id: 'scheduling',
    title: 'Agendamento',
  },
]
