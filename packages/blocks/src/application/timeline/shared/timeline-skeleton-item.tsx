import { Skeleton } from '@tc96/primitives/skeleton'
import type { ReactNode } from 'react'
import { TimelineItem } from './timeline-item'

/** Props of `TimelineSkeletonItem`. */
export interface TimelineSkeletonItemProps {
  /** Replaces the default skeleton lines. */
  children?: ReactNode
  /** Marks the last row, which has no connector. */
  last?: boolean
}

/**
 * A `TimelineItem` with a round skeleton marker and skeleton lines, used while a timeline is pending.
 */
export function TimelineSkeletonItem({
  children,
  last,
}: Readonly<TimelineSkeletonItemProps>) {
  return (
    <TimelineItem
      last={last}
      marker={<Skeleton className="size-8 rounded-full" />}
    >
      {children ?? (
        <div className="grid gap-2 pt-1">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-1/4" />
        </div>
      )}
    </TimelineItem>
  )
}
