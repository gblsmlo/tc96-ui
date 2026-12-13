import { Skeleton } from '@tc96/primitives/skeleton'
import { StatsSkeleton } from '../shared/stats-load-state'

export interface Stats3SkeletonProps {
  /** Accessible name of the element. */
  label: string
}

/**
 * The loading skeleton of `Stats3`, rendered inside a busy `StatsSkeleton`. It
 * carries no data.
 */
export function Stats3Skeleton({ label }: Readonly<Stats3SkeletonProps>) {
  return (
    <StatsSkeleton label={label}>
      <div className="grid divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {['a', 'b', 'c'].map((id) => (
          <div className="flex flex-col gap-3 p-6" key={id}>
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-7 w-20" />
            <Skeleton className="h-2 w-full" />
          </div>
        ))}
      </div>
    </StatsSkeleton>
  )
}
