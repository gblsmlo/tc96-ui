import { ScrollArea } from '@tc96/primitives/scroll-area'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface Layout4Props {
  /** Content after the body with extra top padding; rendered only when passed. */
  bodyBottom?: ReactNode
  /** Body of the page. */
  children: ReactNode
  /** Extra classes merged into the root element. */
  className?: string
  /** Content at the end of the column; rendered only when passed. */
  footer?: ReactNode
  /** Content above the body, such as the title and properties of the record. */
  header: ReactNode
}

/** Single page of one record without a sidebar: a `ScrollArea` that fills the shell content and a centered container (`max-w-3xl`, `p-4`) stacking `header`, the `children` as body, `bodyBottom` and `footer`. Composes `ScrollArea`. It owns the scroll and the padding, so the app shell must not add its own. */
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
