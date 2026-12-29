import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsSecurity3: grey bars in the shape of its
 * session rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsSecurity3Skeleton() {
  return <SettingsRowsSkeleton count={3} end="button" start="avatar" />
}
