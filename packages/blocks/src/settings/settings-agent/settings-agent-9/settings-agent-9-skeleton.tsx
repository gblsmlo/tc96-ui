import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAgent9: grey bars in the shape of its rows,
 * shown while `pending` is true. It renders no data and no handlers.
 */
export function SettingsAgent9Skeleton() {
  return <SettingsRowsSkeleton count={5} end="switch" start="avatar" />
}
