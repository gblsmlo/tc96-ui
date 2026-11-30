'use client'

import { useSidebar } from '@tc96/ui/sidebar'
import type { ReactElement, ReactNode } from 'react'

export function SidebarPanel({
  children,
}: Readonly<{ children?: ReactNode }>): ReactElement {
  const { isMobile, state } = useSidebar()

  return (
    <aside
      className="flex min-h-0 flex-1 flex-col"
      inert={!isMobile && state === 'collapsed'}
    >
      {children}
    </aside>
  )
}
