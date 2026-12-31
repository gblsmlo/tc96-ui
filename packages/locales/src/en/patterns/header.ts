import type { HeaderLabels } from '@tc96/patterns/header-shared/core'
import type { PatternTexts } from '@tc96/patterns/locale/types'

export const header: HeaderLabels = {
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

export const shell: PatternTexts['shell'] = {
  ...header,
  backToApp: 'Back to app',
  itemActions: (title) => `Actions for ${title}`,
  navigation: 'Main navigation',
  projects: 'Projects',
  searchEmpty: 'No pages found.',
  searchPlaceholder: 'Search pages…',
  sections: 'Sections',
  settingsNavigation: 'Settings navigation',
  switchWorkspace: 'Switch workspace',
  toggleSidebar: 'Toggle sidebar',
  workspaces: 'Workspaces',
}

export const navbar: PatternTexts['navbar'] = {
  ...header,
  actions: 'More actions',
  closeMenu: 'Close menu',
  menuTitle: 'Menu',
  navigation: 'Main navigation',
  openMenu: 'Open navigation menu',
  people: 'People on this page',
  peopleOverflow: (count) =>
    count === 1 ? '1 more person' : `${count} more people`,
}
