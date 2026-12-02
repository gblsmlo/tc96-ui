import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsPreference2: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsPreference2Skeleton() {
  return <SettingsRowsSkeleton count={3} start="icon" end="select" />
}
