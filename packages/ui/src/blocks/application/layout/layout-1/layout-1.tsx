import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface Layout1Props {
  centered?: boolean
  children: ReactNode
  className?: string
}

export function Layout1({
  centered = false,
  children,
  className,
}: Readonly<Layout1Props>): ReactElement {
  return (
    <div
      className={cn('flex min-w-0 flex-col', centered && 'flex-1', className)}
      data-slot="layout"
    >
      <div
        className={cn(
          'flex flex-col',
          centered && 'flex-1 items-center justify-center',
        )}
        data-slot="layout-body"
      >
        {children}
      </div>
    </div>
  )
}
