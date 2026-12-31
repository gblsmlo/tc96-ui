import { settingsLoadLabels } from './shared/settings'
import type { SettingsNotificationChannel1Labels } from '@tc96/blocks/settings/settings-notification-channel/settings-notification-channel-1/types'
import type { SettingsNotificationChannel2Labels } from '@tc96/blocks/settings/settings-notification-channel/settings-notification-channel-2/types'

export const settingsNotificationChannel1Labels: SettingsNotificationChannel1Labels =
  {
    ...settingsLoadLabels,
    errorTitle: 'Não foi possível carregar as notificações',
    loading: 'Carregando notificações',
    categories: 'Categorias de notificação',
    cell: (event, channel) => `${event} por ${channel}`,
    description: 'Escolha por onde receber o aviso de cada evento.',
    emptyDescription:
      'Os eventos de notificação aparecem aqui quando existirem.',
    emptyTitle: 'Nenhum evento de notificação',
    event: 'Evento',
    title: 'Canais de notificação',
  }

export const settingsNotificationChannel2Labels: SettingsNotificationChannel2Labels =
  {
    ...settingsLoadLabels,
    errorTitle: 'Não foi possível carregar as notificações',
    loading: 'Carregando notificações',
    channel: (event, channel) => `${event} por ${channel}`,
    description: 'Escolha por onde receber o aviso de cada evento.',
    emptyDescription:
      'Os eventos de notificação aparecem aqui quando existirem.',
    emptyTitle: 'Nenhum evento de notificação',
    channels: (event) => `Canais de ${event}`,
    title: 'Canais de notificação',
  }
