import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'

export interface Navbar12MenuLink {
  description?: string
  href: string
  icon?: ReactNode
  id: string
  label: string
}

export interface Navbar12MenuGroup {
  id: string
  label?: string
  links: Navbar12MenuLink[]
}

export interface Navbar12LinkItem {
  href: string
  id: string
  label: string
}

export interface Navbar12MenuItem {
  groups: Navbar12MenuGroup[]
  id: string
  label: string
}

export type Navbar12Item = Navbar12LinkItem | Navbar12MenuItem

export interface Navbar12Cta {
  href: string
  label: string
}

/**
 * User-visible and screen-reader strings of Navbar12; pass a partial object to
 * override the pt-BR defaults.
 */
export interface Navbar12Labels {
  closeMenu: string
  menuTitle: string
  navigation: string
  openMenu: string
}

export interface Navbar12Props {
  /** Extra classes merged onto the root element. */
  className?: string
  /** Call to action rendered as a button at the end of the bar. */
  cta?: Navbar12Cta
  /** Link target of the brand; defaults to the site root. */
  homeHref?: string
  /** Top-level navigation: plain links or menus with grouped links. */
  items: Navbar12Item[]
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Navbar12Labels>
  /** Mark rendered before the name. */
  logo?: ReactNode
  /** Product name shown next to the logo. */
  name: string
  /** Whether a menu opens on hover as well as on click. */
  openOnHover?: boolean
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
}
