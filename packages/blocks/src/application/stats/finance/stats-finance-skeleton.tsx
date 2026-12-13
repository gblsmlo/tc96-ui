import { Card } from '@tc96/primitives/card'
import { Grid } from '@tc96/primitives/grid'
import { Skeleton } from '@tc96/primitives/skeleton'
import { StatsSkeleton } from '../shared/stats-load-state'

export interface StatsFinanceSkeletonProps {
  /** Accessible name of the element. */
  label: string
}

/**
 * The loading skeleton of `StatsFinance`, rendered inside a busy
 * `StatsSkeleton`. It carries no data.
 */
export function StatsFinanceSkeleton({
  label,
}: Readonly<StatsFinanceSkeletonProps>) {
  return (
    <StatsSkeleton label={label}>
      <Grid className="*:min-w-0" columns={4} gap="4">
        {['opening', 'inflow', 'outflow', 'closing'].map((id) => (
          <Card key={id}>
            <div className="grid gap-4 p-5">
              <div className="flex items-center justify-between gap-3">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="size-9 rounded-lg" />
              </div>
              <Skeleton className="h-7 w-32" />
              <Skeleton className="h-4 w-28" />
            </div>
          </Card>
        ))}
      </Grid>
    </StatsSkeleton>
  )
}
