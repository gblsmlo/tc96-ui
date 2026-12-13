import { Card } from '@tc96/primitives/card'
import { Skeleton } from '@tc96/primitives/skeleton'
import { StatsSkeleton } from '../shared/stats-load-state'

export interface Stats1SkeletonProps {
  /** Accessible name of the element. */
  label: string
}

/**
 * The loading skeleton of `Stats1`, rendered inside a busy `StatsSkeleton`. It
 * carries no data.
 */
export function Stats1Skeleton({ label }: Readonly<Stats1SkeletonProps>) {
  return (
    <StatsSkeleton label={label}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {['a', 'b', 'c', 'd'].map((id) => (
          <Card key={id}>
            <div className="flex flex-col gap-3 p-6">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-32" />
              <Skeleton className="h-4 w-20" />
            </div>
          </Card>
        ))}
      </div>
    </StatsSkeleton>
  )
}
