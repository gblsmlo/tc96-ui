'use client'

import { Separator } from '@tc96/primitives/separator'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { SidebarInset, SidebarTrigger } from '@tc96/primitives/sidebar'
import { cn } from '@tc96/utils'
import {
  type ReactElement,
  type ReactNode,
  useCallback,
  useContext,
} from 'react'
import { HeaderBreadcrumb } from '../../../header-shared/components/header-breadcrumb'
import type { ShellBreadcrumbItem } from '../../core'
import { useAppShellContext } from '../../store/app-shell-context'
import {
  PageActionsContext,
  type PageActionsPlacement,
} from '../../store/page-actions-context'

export interface AppShellMainProps {
  /** `AppShellMainHeader`, `AppShellMainBody` and `AppShellMainFooter`, in this order. */
  children?: ReactNode
}

/** The page beside the sidebar. It is the `main` landmark, so the page content renders no other `main`. */
export function AppShellMain({
  children,
}: Readonly<AppShellMainProps>): ReactElement {
  return <SidebarInset className="min-h-0 min-w-0">{children}</SidebarInset>
}

/** Where the `AppShellPageActions` of the page appear. */
function PageActionsSlot({
  placement,
}: Readonly<{ placement: PageActionsPlacement }>): ReactElement {
  const setSlot = useContext(PageActionsContext)?.setSlot
  const ref = useCallback(
    (element: HTMLDivElement | null) => setSlot?.(placement, element),
    [placement, setSlot],
  )
  return (
    <div
      className="flex items-center gap-2 empty:hidden"
      data-placement={placement}
      data-slot="app-shell-page-actions"
      ref={ref}
    />
  )
}

export interface AppShellMainHeaderProps {
  /**
   * Breadcrumb after the sidebar trigger; the last item is the current page and the others collapse below `md`.
   */
  breadcrumbs?: ShellBreadcrumbItem[]
  /** Content at the end of the header: search, notifications, buttons. */
  children?: ReactNode
}

/** The top of the main area, outside the scrollable body: the sidebar trigger, the breadcrumb, the actions of the app and those a page adds with `AppShellPageActions`. */
export function AppShellMainHeader({
  breadcrumbs,
  children,
}: Readonly<AppShellMainHeaderProps>): ReactElement {
  const { labels, renderLink } = useAppShellContext('AppShellMainHeader')

  return (
    <header
      className="flex h-14 shrink-0 items-center gap-2 border-b px-4"
      data-slot="app-shell-main-header"
    >
      <SidebarTrigger className="-ms-1" />
      {breadcrumbs?.length ? (
        <>
          <Separator className="me-2 h-4" orientation="vertical" />
          <HeaderBreadcrumb
            items={breadcrumbs}
            label={labels.breadcrumb}
            renderLink={renderLink}
          />
        </>
      ) : null}
      <PageActionsSlot placement="breadcrumb" />
      <div className="ms-auto flex items-center gap-2">
        {children}
        <PageActionsSlot placement="end" />
      </div>
    </header>
  )
}

export interface AppShellMainBodyProps {
  /** The page content. */
  children?: ReactNode
  /** Adds padding and a gap around the content; `false` lets the page run edge to edge. Defaults to `true`. */
  padded?: boolean
  /** Scrolls the content; `false` gives the page the height of the area, for a page that scrolls itself. Defaults to `true`. */
  scrollArea?: boolean
}

/** The middle of the main area. It takes the space the header and the footer leave. */
export function AppShellMainBody({
  children,
  padded = true,
  scrollArea = true,
}: Readonly<AppShellMainBodyProps>): ReactElement {
  const page = cn('flex flex-col', padded && 'gap-4 p-4')

  if (!scrollArea)
    return (
      <div
        className={cn(page, 'min-h-0 min-w-0 flex-1')}
        data-slot="app-shell-main-body"
      >
        {children}
      </div>
    )

  return (
    <ScrollArea className="min-h-0 flex-1" data-slot="app-shell-main-body">
      <div className={page}>{children}</div>
    </ScrollArea>
  )
}

export interface AppShellMainFooterProps {
  /** Content of the footer, such as a status or the actions of the page. */
  children?: ReactNode
}

/** The bottom of the main area, outside the scrollable body. */
export function AppShellMainFooter({
  children,
}: Readonly<AppShellMainFooterProps>): ReactElement {
  return (
    <footer
      className="flex min-h-14 shrink-0 items-center gap-2 border-t px-4 py-2"
      data-slot="app-shell-main-footer"
    >
      {children}
    </footer>
  )
}
