import { settingsLoadLabels } from './shared/settings'

export const settingsNotificationChannel1Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as notificações',
  loading: 'Carregando notificações',
  categories: 'Categorias de notificação',
  cell: (event: string, channel: string) => `${event} por ${channel}`,
  description: 'Escolha por onde receber o aviso de cada evento.',
  emptyDescription: 'Os eventos de notificação aparecem aqui quando existirem.',
  emptyTitle: 'Nenhum evento de notificação',
  event: 'Evento',
  title: 'Canais de notificação',
}

export const settingsNotificationChannel2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar as notificações',
  loading: 'Carregando notificações',
  channel: (event: string, channel: string) => `${event} por ${channel}`,
  description: 'Escolha por onde receber o aviso de cada evento.',
  emptyDescription: 'Os eventos de notificação aparecem aqui quando existirem.',
  emptyTitle: 'Nenhum evento de notificação',
  channels: (event: string) => `Canais de ${event}`,
  title: 'Canais de notificação',
}
