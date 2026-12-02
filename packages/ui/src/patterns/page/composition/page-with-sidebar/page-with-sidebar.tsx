'use client'

import { ScrollArea } from '@tc96/ui/scroll-area'
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@tc96/ui/sidebar'
import { Stack } from '@tc96/ui/stack'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'
import { SidebarPanel } from '../../components/sidebar-panel'

type SidebarOpenControl =
  | { onSidebarOpenChange?: undefined; sidebarOpen?: undefined }
  | { onSidebarOpenChange: (open: boolean) => void; sidebarOpen: boolean }

export type PageWithSidebarProps = SidebarOpenControl & {
  /** The page content, in the scrolling area under the header. */
  children?: ReactNode
  /** Classes merged on the full-height root that provides the sidebar state. */
  className?: string
  /** Whether the sidebar starts open when the open state is not controlled. Defaults to `true`. */
  defaultSidebarOpen?: boolean
  /** Content of the 56px header bar, next to the sidebar trigger. */
  header?: ReactNode
  /** Content of the sidebar panel. */
  sidebar: ReactNode
  /** The side the sidebar and its trigger sit on. Defaults to `left`. */
  sidebarSide?: 'left' | 'right'
}

/**
 * A full-height page shell with a collapsible sidebar, a header bar holding the sidebar trigger, and a scrolling content area.
 * Pass `sidebarOpen` with `onSidebarOpenChange` to control the sidebar, or `defaultSidebarOpen` to leave it uncontrolled.
 */
export function PageWithSidebar({
  children,
  className,
  defaultSidebarOpen = true,
  header,
  onSidebarOpenChange,
  sidebar,
  sidebarOpen,
  sidebarSide = 'left',
}: Readonly<PageWithSidebarProps>): ReactElement {
  const trigger = <SidebarTrigger className="shrink-0" />
  const sidebarRegion = (
    <Sidebar side={sidebarSide}>
      <SidebarPanel>{sidebar}</SidebarPanel>
    </Sidebar>
  )

  return (
    <SidebarProvider
      className={cn('h-svh', className)}
      defaultOpen={defaultSidebarOpen}
      onOpenChange={onSidebarOpenChange}
      open={sidebarOpen}
    >
      {sidebarSide === 'left' ? sidebarRegion : null}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <Stack
          align="center"
          className="h-14 shrink-0 px-4"
          direction="row"
          render={<header />}
        >
          {sidebarSide === 'left' ? trigger : null}
          <div className="min-w-0 flex-1">{header}</div>
          {sidebarSide === 'right' ? trigger : null}
        </Stack>
        <SidebarInset className="min-h-0 min-w-0">
          <ScrollArea className="min-h-0 flex-1">{children}</ScrollArea>
        </SidebarInset>
      </div>
      {sidebarSide === 'right' ? sidebarRegion : null}
    </SidebarProvider>
  )
}
