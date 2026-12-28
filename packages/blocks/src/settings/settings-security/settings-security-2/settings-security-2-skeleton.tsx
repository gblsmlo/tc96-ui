import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsSecurity2: a grey bar in the shape of the
 * password row, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsSecurity2Skeleton() {
  return <SettingsRowsSkeleton count={1} end="button" />
}
