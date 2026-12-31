import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface PageFrameGridProps {
  /** The `PageFrameGridItem` parts, in reading order. */
  children: ReactNode
  /** Extra classes merged into the grid. */
  className?: string
}

/** How many of the six columns an item takes. */
export type PageFrameGridSpan = 2 | 4 | 6

export interface PageFrameGridItemProps {
  /** Content of the item; each child is stacked, 16px apart. */
  children: ReactNode
  /** Extra classes merged into the item. */
  className?: string
  /** How many of the six columns the item takes. The spans of a row add up to six. */
  span: PageFrameGridSpan
}

const spanClassNames: Record<PageFrameGridSpan, string> = {
  2: '@4xl/page-frame:col-span-2',
  4: '@4xl/page-frame:col-span-4',
  6: '@4xl/page-frame:col-span-6',
}

/**
 * Six columns for the content of a `PageFrame`, such as `4` and `2` for the main cards of a page and the ones beside them.
 * The last two columns together never go below 24rem, the width of the side panel, and the six are equal once the frame has room for that.
 * When the space for the frame is narrower than 56rem the items are one column.
 */
export function PageFrameGrid({
  children,
  className,
}: Readonly<PageFrameGridProps>): ReactElement {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 @4xl/page-frame:grid-cols-[repeat(4,minmax(0,1fr))_repeat(2,minmax(11.5rem,1fr))]',
        className,
      )}
      data-slot="page-frame-grid"
    >
      {children}
    </div>
  )
}

/** One item of a `PageFrameGrid`. */
export function PageFrameGridItem({
  children,
  className,
  span,
}: Readonly<PageFrameGridItemProps>): ReactElement {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-4',
        spanClassNames[span],
        className,
      )}
      data-slot="page-frame-grid-item"
    >
      {children}
    </div>
  )
}
