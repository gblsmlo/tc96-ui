import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'

/** Props of `TimelineList`. */
export interface TimelineListProps {
  /** The `TimelineItem` rows. */
  children: ReactNode
  /** Merged into the list classes. */
  className?: string
  /** Accessible name of the list. */
  label: string
}

/** The ordered list that holds the rows of a timeline. */
export function TimelineList({
  children,
  className,
  label,
}: Readonly<TimelineListProps>) {
  return (
    <ol
      aria-label={label}
      className={cn('m-0 list-none p-0', className)}
      data-slot="timeline-list"
    >
      {children}
    </ol>
  )
}
