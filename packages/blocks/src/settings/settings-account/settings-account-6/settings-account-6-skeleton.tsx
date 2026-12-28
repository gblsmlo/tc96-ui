import { Skeleton } from '@tc96/primitives/skeleton'
import { SettingsTableSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAccount6: grey bars in the shape of the total,
 * the chart and the usage table, shown while `pending` is true. It renders no
 * data and no handlers.
 */
export function SettingsAccount6Skeleton() {
  return (
    <>
      <div className="flex flex-col gap-2 py-3">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-9 w-40" />
      </div>
      <div className="py-4">
        <Skeleton className="h-55 w-full" />
      </div>
      <SettingsTableSkeleton columns={4} rows={3} />
    </>
  )
}
