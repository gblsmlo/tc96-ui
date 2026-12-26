import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAccount2: grey bars in the shape of its rows,
 * shown while `pending` is true. It renders no data and no handlers.
 */
export function SettingsAccount2Skeleton() {
  return <SettingsRowsSkeleton count={4} end="button" />
}
