import type { ReactNode } from 'react'

export { header as defaultHeaderLabels } from '@tc96/locales/en/patterns/header'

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
