import { ActivityGroup } from '@tc96/patterns/activity/composition/activity-group/activity-group'
import { ActivityItem } from '@tc96/patterns/activity/composition/activity-item/activity-item'
import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'

function SkeletonEvent({ children }: Readonly<{ children?: ReactNode }>) {
  return (
    <ActivityItem
      kind="action"
      leading={<Skeleton className="size-8 rounded-full" />}
    >
      <div className="grid gap-2 pt-1">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/4" />
        {children}
      </div>
    </ActivityItem>
  )
}

/** Props of `RecordActivity1Skeleton`. */
interface RecordActivity1SkeletonProps {
  /** Merged into the root classes. */
  className?: string
  /** Accessible name of the skeleton. */
  label: string
  /** Heading shown above the placeholder rows. */
  title: string
}

/**
 * The loading placeholder of `RecordActivity1`, built from skeleton rows. It carries no data.
 */
export function RecordActivity1Skeleton({
  className,
  label,
  title,
}: Readonly<RecordActivity1SkeletonProps>) {
  return (
    <section
      aria-busy="true"
      aria-label={label}
      className={cn('grid gap-4', className)}
    >
      <h3 className="font-medium text-base">{title}</h3>
      <ActivityGroup>
        <SkeletonEvent />
        <SkeletonEvent>
          <Skeleton className="h-6 w-32" />
        </SkeletonEvent>
        <SkeletonEvent />
      </ActivityGroup>
    </section>
  )
}
