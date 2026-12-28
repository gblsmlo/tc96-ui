import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAgent3: grey bars in the shape of the
 * visibility row, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsAgent3Skeleton() {
  return <SettingsRowsSkeleton count={1} end="select" start="avatar" />
}
