import type { BadgeProps } from '@tc96/primitives/badge'
import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'
import {
  type HeaderBreadcrumbItem,
  type HeaderLabels,
  type HeaderNotification,
  type HeaderSearchGroup,
  type HeaderSearchItem,
  type HeaderTheme,
  type HeaderUser,
} from '../header-shared/core'
import { navbar as defaultNavbarLabels } from '@tc96/locales/en/patterns/header'
export { defaultNavbarLabels }

export type NavbarRenderLink = RenderLink
export type NavbarBreadcrumbItem = HeaderBreadcrumbItem
export type NavbarNotification = HeaderNotification
export type NavbarSearchGroup = HeaderSearchGroup
export type NavbarSearchItem = HeaderSearchItem
export type NavbarTheme = HeaderTheme
export type NavbarUser = HeaderUser

export interface NavbarPerson {
  avatarUrl?: string
  id: string
  name: string
}

export interface NavbarOption {
  badge?: ReactNode
  icon?: ReactNode
  id: string
  label: string
  tone?: BadgeProps['variant']
}

export interface NavbarOptionGroup {
  label?: string
  options: NavbarOption[]
}

export interface NavbarLink {
  description?: string
  href: string
  icon?: ReactNode
  label: string
}

export interface NavbarLinkGroup {
  label?: string
  links: NavbarLink[]
}

export type NavbarLinksItem =
  | { groups?: never; href: string; label: string }
  | { groups: NavbarLinkGroup[]; href?: never; label: string }

export interface NavbarLabels extends HeaderLabels {
  actions: string
  closeMenu: string
  menuTitle: string
  navigation: string
  openMenu: string
  people: string
  peopleOverflow: (count: number) => string
}

export function resolveNavbarLabels(
  labels?: Partial<NavbarLabels>,
): NavbarLabels {
  return { ...defaultNavbarLabels, ...labels }
}
