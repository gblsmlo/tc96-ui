import type { HeaderLabels } from '@tc96/patterns/header-shared/core'
import type { PatternTexts } from '@tc96/patterns/locale/types'

const header: HeaderLabels = {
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

export const navbar: PatternTexts['navbar'] = {
  ...header,
  actions: 'Mais ações',
  closeMenu: 'Fechar menu',
  menuTitle: 'Menu',
  navigation: 'Navegação principal',
  openMenu: 'Abrir menu de navegação',
  people: 'Pessoas nesta página',
  peopleOverflow: (count) =>
    count === 1 ? 'Mais 1 pessoa' : `Mais ${count} pessoas`,
}

export const shell: PatternTexts['shell'] = {
  ...header,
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
