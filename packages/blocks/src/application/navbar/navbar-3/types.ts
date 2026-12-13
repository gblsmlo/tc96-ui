import type { ReactNode } from 'react'

export interface Navbar3Route {
  href: string
  label: string
}

export interface Navbar3RouteGroup {
  label: string
  routes: Navbar3Route[]
}

export interface Navbar3Notification {
  description?: string
  id: string
  time: string
  title: string
  unread?: boolean
}

export interface Navbar3User {
  avatarUrl?: string
  email: string
  name: string
}

export interface Navbar3UserAction {
  icon?: ReactNode
  id: string
  label: string
  variant?: 'default' | 'destructive'
}

/**
 * User-visible and screen-reader strings of Navbar3; pass a partial object to
 * override the pt-BR defaults.
 */
export interface Navbar3Labels {
  account: string
  notifications: string
  notificationsEmpty: string
  notificationsTrigger: (unread: number) => string
  search: string
  searchClose: string
  searchEmpty: string
  searchNavigate: string
  searchOpen: string
  searchPlaceholder: string
  unread: string
}

export interface Navbar3Props {
  /** Extra classes merged onto the root element. */
  className?: string
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Navbar3Labels>
  /** Brand mark rendered at the start of the bar. */
  logo?: ReactNode
  /**
   * Notifications listed in the bell popover; the badge counts the unread ones
   * and none renders the empty text.
   */
  notifications: Navbar3Notification[]
  /** Called with the route `href` chosen in the search dialog. */
  onNavigate?: (href: string) => void
  /** Called with the id of the notification the user opens. */
  onNotificationSelect?: (notificationId: string) => void
  /** Called when the notifications popover opens or closes. */
  onNotificationsOpenChange?: (open: boolean) => void
  /** Called with the id of the user menu action the user picks. */
  onUserAction?: (actionId: string) => void
  /** Route groups searched by the command dialog. */
  routes: Navbar3RouteGroup[]
  /** Signed-in user shown in the account menu. */
  user: Navbar3User
  /** Actions listed in the user menu below the name and e-mail. */
  userActions?: Navbar3UserAction[]
}
