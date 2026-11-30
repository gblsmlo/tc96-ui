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
  children?: ReactNode
  className?: string
  defaultSidebarOpen?: boolean
  header?: ReactNode
  sidebar: ReactNode
  sidebarSide?: 'left' | 'right'
}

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
