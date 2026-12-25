import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsPreference3: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsPreference3Skeleton() {
  return <SettingsRowsSkeleton count={2} start="icon" end="select" />
}
