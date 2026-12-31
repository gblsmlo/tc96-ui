'use client'

import { renderAnchor } from '@tc96/primitives/render-anchor'
import { SidebarProvider } from '@tc96/primitives/sidebar'
import {
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  useCallback,
  useMemo,
  useState,
} from 'react'
import {
  defaultShellLabels,
  type ShellLabels,
  type ShellRenderLink,
} from '../../core'
import {
  AppShellContext,
  type AppShellContextValue,
} from '../../store/app-shell-context'
import {
  PageActionsContext,
  type PageActionsContextValue,
} from '../../store/page-actions-context'
import { usePatternTexts } from '../../../locale/use-pattern-texts'

export interface AppShellProps {
  /** An `AppShellSidebar` followed by an `AppShellMain`. */
  children?: ReactNode
  /**
   * Initial open state of the sidebar when `open` is not controlled. The app reads the `sidebar_state` cookie to set it.
   */
  defaultOpen?: boolean
  /**
   * Overrides the texts of the shell; every visible or accessible text has an English default.
   */
  labels?: Partial<ShellLabels>
  /** The columns of the sidebar: `single`, or `rail` for an `AppShellSidebarRail` beside an `AppShellSidebarPanel`. Defaults to `single`. */
  layout?: 'single' | 'rail'
  /** Called when the sidebar opens or collapses. */
  onOpenChange?: (open: boolean) => void
  /** Controlled open state of the sidebar. */
  open?: boolean
  /**
   * Renders every link (navigation, sub items, breadcrumb) so the app router owns navigation; defaults to a plain anchor.
   */
  renderLink?: ShellRenderLink
}

const emptySlots: PageActionsContextValue['slots'] = {
  breadcrumb: null,
  end: null,
}

const railSidebarWidth = {
  '--sidebar-width': 'calc(var(--sidebar-width-icon) + 16rem)',
} as CSSProperties

/**
 * The frame of an application: a sidebar beside the main area, each with a header, a middle and a footer. It holds the open state of the sidebar and gives its parts the texts and the link renderer.
 * It never routes, fetches or applies a theme, and its parts take no `className`: the app fills the slots and picks the options.
 */
export function AppShell({
  children,
  defaultOpen,
  labels,
  layout = 'single',
  onOpenChange,
  open,
  renderLink = renderAnchor,
}: Readonly<AppShellProps>): ReactElement {
  const texts = usePatternTexts('shell', defaultShellLabels)
  const context = useMemo<AppShellContextValue>(
    () => ({ labels: { ...texts, ...labels }, layout, renderLink }),
    [labels, layout, renderLink, texts],
  )
  const [slots, setSlots] = useState(emptySlots)
  const setSlot = useCallback<PageActionsContextValue['setSlot']>(
    (placement, element) =>
      setSlots((current) => ({ ...current, [placement]: element })),
    [],
  )
  const pageActions = useMemo(() => ({ setSlot, slots }), [setSlot, slots])

  return (
    <AppShellContext.Provider value={context}>
      <SidebarProvider
        className="h-svh"
        defaultOpen={defaultOpen}
        labels={{
          sidebar: context.labels.navigation,
          toggle: context.labels.toggleSidebar,
        }}
        onOpenChange={onOpenChange}
        open={open}
        style={layout === 'rail' ? railSidebarWidth : undefined}
      >
        <PageActionsContext value={pageActions}>{children}</PageActionsContext>
      </SidebarProvider>
    </AppShellContext.Provider>
  )
}
