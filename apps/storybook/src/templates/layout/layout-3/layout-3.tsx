import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface Layout3Props {
  /** Content below the body, such as a footer line or actions. */
  bottom: ReactNode
  /** Body of the page. */
  children: ReactNode
  /** Extra classes merged into the root element. */
  className?: string
  /** Content above the body, such as stats. */
  top: ReactNode
}

/** Page body with three slots and `gap-4` between them: `top`, the `children` that fill the rest of the page, and `bottom` for anything else. It renders plain markup and composes no pattern. */
export function Layout3({
  bottom,
  children,
  className,
  top,
}: Readonly<Layout3Props>): ReactElement {
  return (
    <div
      className={cn('flex min-h-0 min-w-0 flex-1 flex-col gap-4', className)}
      data-slot="layout"
    >
      <div data-slot="layout-top">{top}</div>
      <div className="flex min-h-0 flex-1 flex-col" data-slot="layout-body">
        {children}
      </div>
      <div data-slot="layout-bottom">{bottom}</div>
    </div>
  )
}
