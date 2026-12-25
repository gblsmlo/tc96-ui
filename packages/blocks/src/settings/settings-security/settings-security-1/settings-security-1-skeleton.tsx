import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsSecurity1: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsSecurity1Skeleton() {
  return <SettingsRowsSkeleton count={4} end="switch" />
}
