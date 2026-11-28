import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface Layout2Props {
  children: ReactNode
  className?: string
  top: ReactNode
}

export function Layout2({
  children,
  className,
  top,
}: Readonly<Layout2Props>): ReactElement {
  return (
    <div
      className={cn('flex min-h-0 min-w-0 flex-1 flex-col gap-4', className)}
      data-slot="layout"
    >
      <div data-slot="layout-top">{top}</div>
      <div className="flex min-h-0 flex-1 flex-col" data-slot="layout-body">
        {children}
      </div>
    </div>
  )
}
