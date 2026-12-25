'use client'

import { useMediaQuery } from '@tc96/primitives/hooks/use-media-query'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export interface FlowPageLayoutProps {
  /** Content of the main area. */
  canvas: ReactNode
  /** Extra classes merged into the root element. */
  className?: string
  /** Docked panel on the right. */
  inspector: ReactNode
  /** Content layered over the canvas, such as the assistant. */
  overlay?: ReactNode
  /** Renders the left column; receives `true` when the screen is narrow and the library should collapse. Without it there is no left column. */
  renderLibrary?: (collapsed: boolean) => ReactNode
}

/** Frame of a flow editor: the optional step library, the canvas with its overlay and the inspector in a row. The library collapses on narrow screens. */
export function FlowPageLayout({
  canvas,
  className,
  inspector,
  overlay,
  renderLibrary,
}: Readonly<FlowPageLayoutProps>): ReactElement {
  const wide = useMediaQuery('md')

  return (
    <div
      className={cn(
        'flex min-h-160 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border bg-background',
        className,
      )}
      data-slot="flow-page"
    >
      <div className="flex min-h-0 min-w-0 flex-1">
        {renderLibrary?.(!wide)}
        <div className="relative min-w-0 flex-1" data-slot="flow-page-canvas">
          {canvas}
          {overlay}
        </div>
        {inspector}
      </div>
    </div>
  )
}
