import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'

export interface Navbar8Category {
  id: string
  label: string
}

export interface Navbar8Notification {
  description?: string
  id: string
  read?: boolean
  time: string
  title: string
}

export interface Navbar8User {
  email?: string
  image?: string
  name: string
}

/**
 * User-visible and screen-reader strings of Navbar8; pass a partial object to
 * override the pt-BR defaults.
 */
export interface Navbar8Labels {
  account: string
  categories: string
  deploy: string
  notifications: string
  notificationsEmpty: string
  notificationsTrigger: (unread: number) => string
  unread: string
}

export interface Navbar8Props {
  /** Categories rendered as a pill group; no pills render when omitted. */
  categories?: Navbar8Category[]
  /** Id of the checked category. */
  category?: string
  /** Extra classes merged onto the root element. */
  className?: string
  /** Link target of the brand; the brand is plain text when omitted. */
  homeHref?: string
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Navbar8Labels>
  /** Brand mark rendered before the name. */
  logo?: ReactNode
  /**
   * Menu items (`MenuItem`, `MenuSeparator`) rendered in the overflow or
   * account menu; the trigger is hidden when omitted.
   */
  menu?: ReactNode
  /** Brand name shown next to the logo. */
  name: string
  /**
   * Notifications listed in the bell popover; the bell is hidden when omitted.
   */
  notifications?: Navbar8Notification[]
  /** Called with the id of the category the user picks. */
  onCategoryChange?: (id: string) => void
  /**
   * Called when the deploy button is pressed; the button renders only when
   * provided.
   */
  onDeploy?: () => void
  /** Called with the id of the notification the user opens. */
  onNotificationSelect?: (id: string) => void
  /** Disables the deploy button. */
  pending?: boolean
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
  /**
   * Signed-in user shown in the avatar menu; the menu is hidden when omitted.
   */
  user?: Navbar8User
}
