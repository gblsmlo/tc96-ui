import { ScrollArea } from '@tc96/ui/scroll-area'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface Layout5Props {
  bodyBottom?: ReactNode
  children: ReactNode
  className?: string
  footer?: ReactNode
  header: ReactNode
  sidebar: ReactNode
}

export function Layout5({
  bodyBottom,
  children,
  className,
  footer,
  header,
  sidebar,
}: Readonly<Layout5Props>): ReactElement {
  return (
    <ScrollArea
      className={cn('@container flex-1', className)}
      data-slot="layout"
    >
      <div
        className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-start gap-4 p-4 @4xl:grid-cols-[minmax(0,1fr)_20rem]"
        data-slot="layout-container"
      >
        <div className="flex min-w-0 flex-col gap-4" data-slot="layout-main">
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
        <div className="flex min-w-0 flex-col gap-4" data-slot="layout-sidebar">
          {sidebar}
        </div>
      </div>
    </ScrollArea>
  )
}
