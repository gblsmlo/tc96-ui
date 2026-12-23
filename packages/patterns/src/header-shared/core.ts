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
  account: 'Account',
  breadcrumb: 'Breadcrumb',
  markAllRead: 'Mark all as read',
  notifications: 'Notifications',
  notificationsEmpty: 'No notifications.',
  notificationsTrigger: (unread) => {
    if (!unread) return 'Notifications'
    return `Notifications, ${unread} unread`
  },
  search: 'Search',
  searchClose: 'Close',
  searchEmpty: 'No results found.',
  searchNavigate: 'Navigate',
  searchOpen: 'Open',
  searchPlaceholder: 'Search…',
  signOut: 'Sign out',
  theme: 'Theme',
  themeDark: 'Dark',
  themeLight: 'Light',
  themeSystem: 'System',
  unread: 'Unread',
}
