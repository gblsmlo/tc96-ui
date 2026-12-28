import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAgent7: grey bars in the shape of its rows,
 * shown while `pending` is true. It renders no data and no handlers.
 */
export function SettingsAgent7Skeleton() {
  return <SettingsRowsSkeleton count={5} end="switch" start="icon" />
}
