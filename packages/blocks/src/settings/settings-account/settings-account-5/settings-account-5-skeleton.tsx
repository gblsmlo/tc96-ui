import { Skeleton } from '@tc96/primitives/skeleton'
import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAccount5: grey bars in the shape of the
 * balance and of the rows under it, shown while `pending` is true. It renders
 * no data and no handlers.
 */
export function SettingsAccount5Skeleton() {
  return (
    <>
      <div className="flex flex-col gap-2 py-3">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-9 w-40" />
      </div>
      <SettingsRowsSkeleton count={2} end="switch" />
    </>
  )
}
