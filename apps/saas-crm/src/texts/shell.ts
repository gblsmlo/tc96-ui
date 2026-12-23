import type { ShellLabels } from '@tc96/ui/web'

export const shellLabels: ShellLabels = {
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
  searchNavigate: 'Navegar',
  searchOpen: 'Abrir',
  signOut: 'Sair',
  theme: 'Tema',
  themeDark: 'Escuro',
  themeLight: 'Claro',
  themeSystem: 'Sistema',
  unread: 'Não lida',
  backToApp: 'Voltar ao app',
  itemActions: (title) => `Ações de ${title}`,
  navigation: 'Navegação principal',
  projects: 'Projetos',
  searchEmpty: 'Nenhuma página encontrada.',
  searchPlaceholder: 'Buscar páginas…',
  sections: 'Seções',
  settingsNavigation: 'Navegação de configurações',
  switchWorkspace: 'Trocar workspace',
  toggleSidebar: 'Alternar barra lateral',
  workspaces: 'Workspaces',
}
