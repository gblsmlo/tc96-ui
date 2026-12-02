import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsCatalog3: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsCatalog3Skeleton() {
  return <SettingsRowsSkeleton count={4} end="menu" />
}
