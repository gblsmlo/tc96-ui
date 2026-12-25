import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'

interface Changelog1ItemProps {
  /** The release beside the marker. */
  children: ReactNode
  /** Drops the connector line under the marker and the bottom padding. */
  last?: boolean
  /** The node at the start of the item, a dot or its skeleton. */
  marker: ReactNode
}

/**
 * One release: a marker with a connector line to the next row, beside the content. It owns layout only.
 */
export function Changelog1Item({
  children,
  last = false,
  marker,
}: Readonly<Changelog1ItemProps>) {
  return (
    <li
      className="flex gap-3"
      data-last={last ? '' : undefined}
      data-slot="changelog-1-item"
    >
      <div
        className="flex shrink-0 flex-col items-center"
        data-slot="changelog-1-marker"
      >
        {marker}
        {last ? null : (
          <span
            aria-hidden="true"
            className="mt-1 w-px flex-1 bg-border"
            data-slot="changelog-1-connector"
          />
        )}
      </div>
      <div
        className={cn('min-w-0 flex-1', last ? '' : 'pb-6')}
        data-slot="changelog-1-content"
      >
        {children}
      </div>
    </li>
  )
}
