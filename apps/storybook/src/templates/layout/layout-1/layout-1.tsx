import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface Layout1Props {
  /** Fills the height of the parent and centers `children` on both axes. Off by default: the content sits at the top at its own height. Centering needs a parent with a height. */
  centered?: boolean
  /** Body of the page. */
  children: ReactNode
  /** Extra classes merged into the root element. */
  className?: string
}

/** Page body with one slot, the `children`, inside the content of an app shell. By default the content sits at the top at its own height; `centered` takes the height of the parent and centers it, the focus of an empty state. It renders plain markup and composes no pattern. */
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
