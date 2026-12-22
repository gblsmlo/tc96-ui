import type { ReactNode } from 'react'

export interface HeaderBreadcrumbItem {
  href?: string
  icon?: ReactNode
  label: string
}

export interface HeaderUser {
  avatarUrl?: string
  email?: string
  name: string
}

export interface HeaderNotification {
  description?: string
  id: string
  time: string
  title: string
  unread?: boolean
}

export interface HeaderAction {
  icon?: ReactNode
  label: string
  onSelect: () => void
  variant?: 'default' | 'destructive'
}

export type HeaderTheme = 'light' | 'dark' | 'system'

export interface HeaderSearchItem {
  label: string
  value: string
}

export interface HeaderSearchGroup {
  items: HeaderSearchItem[]
  value?: string
}

export interface HeaderLabels {
  account: string
  breadcrumb: string
  markAllRead: string
  notifications: string
  notificationsEmpty: string
  notificationsTrigger: (unread: number) => string
  search: string
  searchClose: string
  searchEmpty: string
  searchNavigate: string
  searchOpen: string
  searchPlaceholder: string
  signOut: string
  theme: string
  themeDark: string
  themeLight: string
  themeSystem: string
  unread: string
}

export const defaultHeaderLabels: HeaderLabels = {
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
