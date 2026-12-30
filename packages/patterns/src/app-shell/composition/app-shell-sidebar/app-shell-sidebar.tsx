'use client'

import { Separator } from '@tc96/primitives/separator'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@tc96/primitives/sidebar'
import { Text } from '@tc96/primitives/text'
import type { ReactElement, ReactNode } from 'react'
import { useAppShellContext } from '../../store/app-shell-context'

export interface AppShellSidebarProps {
  /**
   * `AppShellSidebarHeader`, `AppShellSidebarContent` and `AppShellSidebarFooter`, in this order; with the `rail` layout, an `AppShellSidebarRail` and an `AppShellSidebarPanel`.
   */
  children?: ReactNode
  /** Adds a strip on the edge of the sidebar that toggles it on click. */
  edgeToggle?: boolean
  /** `sidebar` is flush with the edge of the screen, `floating` is a raised card and `inset` raises the main area instead. Defaults to `inset`. */
  variant?: 'sidebar' | 'floating' | 'inset'
}

/** The sidebar of the shell. It collapses to icons, and becomes a sheet below the `md` breakpoint. */
export function AppShellSidebar({
  children,
  edgeToggle = false,
  variant = 'inset',
}: Readonly<AppShellSidebarProps>): ReactElement {
  const { layout } = useAppShellContext('AppShellSidebar')

  return (
    <Sidebar
      className={
        layout === 'rail'
          ? 'overflow-hidden *:data-[slot=sidebar-inner]:flex-row'
          : undefined
      }
      collapsible="icon"
      variant={variant}
    >
      {children}
      {edgeToggle ? <SidebarRail /> : null}
    </Sidebar>
  )
}

export interface AppShellSidebarColumnProps {
  /** The header, content and footer slots of the column. */
  children?: ReactNode
}

/** The icon column of a sidebar with the `rail` layout. It stays visible while the sidebar is collapsed. */
export function AppShellSidebarRail({
  children,
}: Readonly<AppShellSidebarColumnProps>): ReactElement {
  return (
    <Sidebar className="w-(--sidebar-width-icon)" collapsible="none">
      {children}
    </Sidebar>
  )
}

/** The wide column of a sidebar with the `rail` layout. It is hidden while the sidebar is collapsed. */
export function AppShellSidebarPanel({
  children,
}: Readonly<AppShellSidebarColumnProps>): ReactElement {
  return (
    <>
      <Separator orientation="vertical" />
      <Sidebar className="min-w-0 flex-1" collapsible="none">
        {children}
      </Sidebar>
    </>
  )
}

export interface AppShellSidebarHeaderProps {
  /** Content of the header, such as the workspace switcher and the search. */
  children?: ReactNode
  /** `bar` gives it the height of `AppShellMainHeader`, so the two line up. Defaults to `auto`. */
  height?: 'auto' | 'bar'
}

/** The top of the sidebar, outside the scrollable content. */
export function AppShellSidebarHeader({
  children,
  height = 'auto',
}: Readonly<AppShellSidebarHeaderProps>): ReactElement {
  return (
    <SidebarHeader
      className={height === 'bar' ? 'h-14 justify-center' : undefined}
    >
      {children}
    </SidebarHeader>
  )
}

export interface AppShellSidebarTitleProps {
  /** The title, such as the name of the current section. */
  children?: ReactNode
}

/** A heading for the header of the sidebar. */
export function AppShellSidebarTitle({
  children,
}: Readonly<AppShellSidebarTitleProps>): ReactElement {
  return (
    <Text
      className="px-2"
      foreground="inherit"
      render={<h2 />}
      truncate
      weight="medium"
    >
      {children}
    </Text>
  )
}

export interface AppShellSidebarContentProps {
  /** Where the content sits while it is shorter than the space; `between` pushes the first child to the top and the last to the bottom. Defaults to `top`. */
  align?: 'top' | 'center' | 'bottom' | 'between'
  /** The navigation. */
  children?: ReactNode
}

/** The middle of the sidebar, which scrolls and takes the space the header and the footer leave. */
export function AppShellSidebarContent({
  align,
  children,
}: Readonly<AppShellSidebarContentProps>): ReactElement {
  return <SidebarContent align={align}>{children}</SidebarContent>
}

export interface AppShellSidebarFooterProps {
  /** Content of the footer, such as the account menu. */
  children?: ReactNode
}

/** The bottom of the sidebar, outside the scrollable content. */
export function AppShellSidebarFooter({
  children,
}: Readonly<AppShellSidebarFooterProps>): ReactElement {
  return <SidebarFooter>{children}</SidebarFooter>
}
