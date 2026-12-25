import { Skeleton } from '@tc96/primitives/skeleton'
import { SettingsTableSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsNotificationChannel1: grey bars in the shape
 * of its sections and rows, shown while `pending` is true. It renders no data
 * and no handlers.
 */
export function SettingsNotificationChannel1Skeleton() {
  return (
    <>
      <div className="flex gap-4 py-3">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-8 w-24" />
      </div>
      <SettingsTableSkeleton columns={4} rows={5} />
    </>
  )
}
