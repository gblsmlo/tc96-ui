import type { HeaderLabels } from '@tc96/patterns/header-shared/core'

export const headerLabels: HeaderLabels = {
  account: 'Conta',
  breadcrumb: 'Trilha de navegação',
  markAllRead: 'Marcar todas como lidas',
  notifications: 'Notificações',
  notificationsEmpty: 'Nenhuma notificação.',
  notificationsTrigger: (unread) => {
    if (!unread) return 'Notificações'
    return `Notificações, ${unread} ${unread === 1 ? 'não lida' : 'não lidas'}`
  },
  search: 'Buscar',
  searchClose: 'Fechar',
  searchEmpty: 'Nenhum resultado encontrado.',
  searchNavigate: 'Navegar',
  searchOpen: 'Abrir',
  searchPlaceholder: 'Buscar…',
  signOut: 'Sair',
  theme: 'Tema',
  themeDark: 'Escuro',
  themeLight: 'Claro',
  themeSystem: 'Sistema',
  unread: 'Não lida',
}
