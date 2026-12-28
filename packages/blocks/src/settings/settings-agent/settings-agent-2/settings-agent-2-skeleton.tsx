import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAgent2: grey bars in the shape of its rows,
 * shown while `pending` is true. It renders no data and no handlers.
 */
export function SettingsAgent2Skeleton() {
  return <SettingsRowsSkeleton count={3} end="select" />
}
