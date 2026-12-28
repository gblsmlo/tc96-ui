import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAgent8: grey bars in the shape of its rows,
 * shown while `pending` is true. It renders no data and no handlers.
 */
export function SettingsAgent8Skeleton() {
  return <SettingsRowsSkeleton count={4} end="switch" start="icon" />
}
