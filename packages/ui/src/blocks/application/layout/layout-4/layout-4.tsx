import { ScrollArea } from '@tc96/ui/scroll-area'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface Layout4Props {
  bodyBottom?: ReactNode
  children: ReactNode
  className?: string
  footer?: ReactNode
  header: ReactNode
}

export function Layout4({
  bodyBottom,
  children,
  className,
  footer,
  header,
}: Readonly<Layout4Props>): ReactElement {
  return (
    <ScrollArea className={cn('flex-1', className)} data-slot="layout">
      <div
        className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4"
        data-slot="layout-container"
      >
        <div data-slot="layout-header">{header}</div>
        <div data-slot="layout-body">{children}</div>
        {bodyBottom ? (
          <div className="pt-4" data-slot="layout-body-bottom">
            {bodyBottom}
          </div>
        ) : null}
        {footer ? (
          <div className="flex flex-col gap-4" data-slot="layout-footer">
            {footer}
          </div>
        ) : null}
      </div>
    </ScrollArea>
  )
}
