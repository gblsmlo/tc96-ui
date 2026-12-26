import {
  SettingsCollapsedSkeleton,
  SettingsRowsSkeleton,
} from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsNotificationChannel2: grey bars in the shape
 * of its groups and rows, shown while `pending` is true. It renders no data and
 * no handlers.
 */
export function SettingsNotificationChannel2Skeleton() {
  return (
    <div>
      <SettingsCollapsedSkeleton key="group-0">
        <SettingsRowsSkeleton count={2} end="button" />
      </SettingsCollapsedSkeleton>
      <SettingsCollapsedSkeleton key="group-1">
        <SettingsRowsSkeleton count={2} end="button" />
      </SettingsCollapsedSkeleton>
    </div>
  )
}
