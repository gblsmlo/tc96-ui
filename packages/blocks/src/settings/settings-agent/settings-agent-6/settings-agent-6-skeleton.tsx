import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAgent6: grey bars in the shape of its rows,
 * shown while `pending` is true. It renders no data and no handlers.
 */
export function SettingsAgent6Skeleton() {
  return <SettingsRowsSkeleton count={6} end="switch" start="avatar" />
}
