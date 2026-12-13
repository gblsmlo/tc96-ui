import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { ActivityItemProps } from '../../core'

/** One row of the feed, an `li` on a grid of a 32px leading track, the content and an optional trailing column, 12px apart. A 1px rail runs down the center of the leading track to the next row and stops at the last. */
export function ActivityItem({
  children,
  className,
  framed = false,
  kind,
  leading,
  replies,
  trailing,
  ...props
}: Readonly<ActivityItemProps>): ReactElement {
  return (
    <li
      className={cn(
        'relative grid grid-cols-[--spacing(8)_minmax(0,1fr)_auto] gap-x-3 not-last:pb-5 not-last:before:absolute not-last:before:start-3.75 not-last:before:bottom-2 not-last:before:w-px not-last:before:bg-border',
        framed ? 'not-last:before:top-11' : 'not-last:before:top-10',
        className,
      )}
      data-kind={kind}
      data-slot="activity-item"
      {...props}
    >
      <div
        className={cn(
          'flex h-8 items-center justify-center [--avatar-size:--spacing(8)]',
          framed ? 'mt-1' : undefined,
        )}
        data-slot="activity-item-leading"
      >
        {leading}
      </div>
      <div
        className={cn('min-w-0', trailing ? undefined : 'col-span-2')}
        data-slot="activity-item-content"
      >
        {children}
      </div>
      {trailing ? (
        <div
          className="flex h-8 items-center gap-1 self-start"
          data-slot="activity-item-trailing"
        >
          {trailing}
        </div>
      ) : null}
      {replies ? (
        <div className="col-span-2 col-start-2 min-w-0">{replies}</div>
      ) : null}
    </li>
  )
}
