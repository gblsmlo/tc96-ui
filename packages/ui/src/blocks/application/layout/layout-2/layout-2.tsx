import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface Layout2Props {
  /** Body of the page. */
  children: ReactNode
  /** Extra classes merged into the root element. */
  className?: string
  /** Content above the body, such as stats. */
  top: ReactNode
}

/** Page body with two slots and `gap-4` between them: `top` for stats and the `children`, which grow to fill the rest of the page, for a collection view. It renders plain markup and composes no pattern. */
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
