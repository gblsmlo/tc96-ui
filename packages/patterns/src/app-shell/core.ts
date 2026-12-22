import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'

export type ShellRenderLink = RenderLink

export interface ShellAction {
  icon?: ReactNode
  label: string
  onSelect: () => void
  variant?: 'default' | 'destructive'
}

export interface ShellNavSubItem {
  active?: boolean
  badge?: ReactNode
  href: string
  title: string
}

export interface ShellNavItem {
  actions?: ShellAction[]
  active?: boolean
  badge?: ReactNode
  href?: string
  icon?: ReactNode
  items?: ShellNavSubItem[]
  title: string
}

export interface ShellNavGroup {
  items: ShellNavItem[]
  label?: string
}

export interface ShellWorkspace {
  description?: string
  id: string
  logo?: ReactNode
  name: string
}

export interface ShellUser {
  avatarUrl?: string
  email: string
  name: string
}

export interface ShellBreadcrumbItem {
  href?: string
  label: string
}

export type ShellTheme = 'light' | 'dark' | 'system'

export interface ShellNotification {
  description?: string
  id: string
  time: string
  title: string
  unread?: boolean
}

export interface ShellLabels {
  account: string
  backToApp: string
  breadcrumb: string
  itemActions: (title: string) => string
  markAllRead: string
  navigation: string
  notifications: string
  notificationsEmpty: string
  notificationsTrigger: (unread: number) => string
  projects: string
  search: string
  searchClose: string
  searchEmpty: string
  searchNavigate: string
  searchOpen: string
  searchPlaceholder: string
  sections: string
  settingsNavigation: string
  signOut: string
  switchWorkspace: string
  theme: string
  themeDark: string
  themeLight: string
  themeSystem: string
  toggleSidebar: string
  unread: string
  workspaces: string
}

export type ShellSettings = { navigation: ShellNavGroup[] } & (
  | { backHref: string; onBack?: never }
  | { backHref?: never; onBack: () => void }
)

export interface ShellProject {
  active?: boolean
  href: string
  progress: number
  title: string
}

export interface ShellSection {
  icon: ReactNode
  id: string
  navigation: ShellNavGroup[]
  title: string
}

export interface ShellUsage {
  action?: ReactNode
  description?: string
  label: string
  max: number
  value: number
  valueLabel: string
}

export const defaultShellLabels: ShellLabels = {
  account: 'Conta',
  backToApp: 'Voltar ao app',
  breadcrumb: 'Trilha de navegação',
  itemActions: (title) => `Ações de ${title}`,
  markAllRead: 'Marcar todas como lidas',
  navigation: 'Navegação principal',
  notifications: 'Notificações',
  notificationsEmpty: 'Nenhuma notificação.',
  notificationsTrigger: (unread) =>
    unread ? `Notificações, ${unread} não lidas` : 'Notificações',
  projects: 'Projetos',
  search: 'Buscar',
  searchClose: 'Fechar',
  searchEmpty: 'Nenhuma página encontrada.',
  searchNavigate: 'Navegar',
  searchOpen: 'Abrir',
  searchPlaceholder: 'Buscar páginas…',
  sections: 'Seções',
  settingsNavigation: 'Navegação de configurações',
  signOut: 'Sair',
  switchWorkspace: 'Trocar workspace',
  theme: 'Tema',
  themeDark: 'Escuro',
  themeLight: 'Claro',
  themeSystem: 'Sistema',
  toggleSidebar: 'Alternar barra lateral',
  unread: 'Não lida',
  workspaces: 'Workspaces',
}

export function resolveShellLabels(labels?: Partial<ShellLabels>): ShellLabels {
  return { ...defaultShellLabels, ...labels }
}

export interface ShellRoute {
  label: string
  value: string
}

export interface ShellRouteGroup {
  items: ShellRoute[]
  value?: string
}

/** The searchable pages of the navigation: every item with a link, and every sub item as `item / sub item`. */
export function toShellRoutes(groups: ShellNavGroup[]): ShellRouteGroup[] {
  return groups
    .map((group) => ({
      items: group.items.flatMap((item) => [
        ...(item.href ? [{ label: item.title, value: item.href }] : []),
        ...(item.items ?? []).map((sub) => ({
          label: `${item.title} / ${sub.title}`,
          value: sub.href,
        })),
      ]),
      value: group.label,
    }))
    .filter((group) => group.items.length)
}
