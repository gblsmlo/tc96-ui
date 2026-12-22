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
} from '../header-shared/core'

export type ShellRenderLink = RenderLink

export type ShellAction = HeaderAction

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

export type ShellBreadcrumbItem = HeaderBreadcrumbItem

export type ShellTheme = HeaderTheme

export type ShellNotification = HeaderNotification

export interface ShellLabels extends HeaderLabels {
  backToApp: string
  itemActions: (title: string) => string
  navigation: string
  projects: string
  sections: string
  settingsNavigation: string
  switchWorkspace: string
  toggleSidebar: string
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
  ...defaultHeaderLabels,
  backToApp: 'Voltar ao app',
  itemActions: (title) => `Ações de ${title}`,
  navigation: 'Navegação principal',
  projects: 'Projetos',
  searchEmpty: 'Nenhuma página encontrada.',
  searchPlaceholder: 'Buscar páginas…',
  sections: 'Seções',
  settingsNavigation: 'Navegação de configurações',
  switchWorkspace: 'Trocar workspace',
  toggleSidebar: 'Alternar barra lateral',
  workspaces: 'Workspaces',
}

export function resolveShellLabels(labels?: Partial<ShellLabels>): ShellLabels {
  return { ...defaultShellLabels, ...labels }
}

export type ShellRoute = HeaderSearchItem

export type ShellRouteGroup = HeaderSearchGroup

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
