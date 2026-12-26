'use client'

import { Button } from '@tc96/primitives/button'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@tc96/primitives/sidebar'
import { type ReactElement, useMemo } from 'react'
import {
  HeaderSearch,
  HeaderSearchShortcut,
} from '../../../header-shared/components/header-search'
import { type ShellNavGroup, toShellRoutes } from '../../core'
import { useAppShellContext } from '../../store/app-shell-context'

export interface AppShellSearchProps {
  /** The navigation groups whose items become the search results. */
  groups: ShellNavGroup[]
  /** Called with the href of the page picked. */
  onNavigate?: (href: string) => void
  /** Where the button sits: a menu item of the sidebar, or a button of the main header. Defaults to `sidebar`. */
  placement?: 'sidebar' | 'header'
}

/**
 * The search button and its command dialog over the navigation items; it also opens on the keyboard shortcut.
 */
export function AppShellSearch({
  groups,
  onNavigate,
  placement = 'sidebar',
}: Readonly<AppShellSearchProps>): ReactElement {
  const { labels } = useAppShellContext('AppShellSearch')
  const inSidebar = placement === 'sidebar'
  const routes = useMemo(() => toShellRoutes(groups), [groups])

  const dialog = (
    <HeaderSearch
      groups={routes}
      labels={labels}
      onSelect={onNavigate}
      trigger={
        inSidebar ? (
          <SidebarMenuButton
            className="border border-input bg-background shadow-(shadow:--input-shadow) dark:bg-input/32 dark:hover:bg-sidebar-accent"
            tooltip={labels.search}
          />
        ) : (
          <Button size="sm" variant="outline" />
        )
      }
    >
      <span className={inSidebar ? undefined : 'max-sm:sr-only'}>
        {labels.search}
      </span>
      <span
        className={
          inSidebar
            ? 'ms-auto group-data-[collapsible=icon]:hidden'
            : 'max-sm:hidden'
        }
      >
        <HeaderSearchShortcut />
      </span>
    </HeaderSearch>
  )
  if (!inSidebar) return dialog

  return (
    <SidebarMenu>
      <SidebarMenuItem>{dialog}</SidebarMenuItem>
    </SidebarMenu>
  )
}
