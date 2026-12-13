import { Skeleton } from '@tc96/primitives/skeleton'
import { StatsSkeleton } from '../shared/stats-load-state'

export interface Stats5SkeletonProps {
  /** Accessible name of the element. */
  label: string
}

/**
 * The loading skeleton of `Stats5`, rendered inside a busy `StatsSkeleton`. It
 * carries no data.
 */
export function Stats5Skeleton({ label }: Readonly<Stats5SkeletonProps>) {
  return (
    <StatsSkeleton label={label}>
      <div className="grid divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {['a', 'b', 'c'].map((id) => (
          <div className="flex flex-col gap-3 p-6" key={id}>
            <Skeleton className="h-4 w-28" />
            <div className="flex items-center justify-between gap-2">
              <Skeleton className="h-9 w-32" />
              <Skeleton className="h-5 w-14 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </StatsSkeleton>
  )
}
