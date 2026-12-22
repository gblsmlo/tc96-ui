import type { BadgeProps } from '@tc96/primitives/badge'
import type { RenderLink } from '@tc96/primitives/render-anchor'
import type { ReactNode } from 'react'
import {
  defaultHeaderLabels,
  type HeaderAction,
  type HeaderBreadcrumbItem,
  type HeaderLabels,
  type HeaderNotification,
  type HeaderSearchGroup,
  type HeaderSearchItem,
  type HeaderTheme,
  type HeaderUser,
} from '../header-shared/core'

export type NavbarRenderLink = RenderLink
export type NavbarAction = HeaderAction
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

export const defaultNavbarLabels: NavbarLabels = {
  ...defaultHeaderLabels,
  actions: 'Mais ações',
  closeMenu: 'Fechar menu',
  menuTitle: 'Menu',
  navigation: 'Navegação principal',
  openMenu: 'Abrir menu de navegação',
  people: 'Pessoas nesta página',
  peopleOverflow: (count) =>
    count === 1 ? 'Mais 1 pessoa' : `Mais ${count} pessoas`,
}

export function resolveNavbarLabels(
  labels?: Partial<NavbarLabels>,
): NavbarLabels {
  return { ...defaultNavbarLabels, ...labels }
}
