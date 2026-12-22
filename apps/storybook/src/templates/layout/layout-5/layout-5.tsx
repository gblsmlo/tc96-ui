import { ScrollArea } from '@tc96/primitives/scroll-area'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface Layout5Props {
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
  /** Column of 20rem beside the main column from a `@4xl` container width, and below it under that width. */
  sidebar: ReactNode
}

/** Single page of one record with a sidebar: the `ScrollArea` and the container of `Layout4`, wider (`max-w-6xl`), holding the main column (`header`, `children`, `bodyBottom`, `footer`) and a `sidebar` of 20rem. Composes `ScrollArea`. It owns the scroll and the padding, so the app shell must not add its own. */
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
