import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsCatalog8: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsCatalog8Skeleton() {
  return <SettingsRowsSkeleton count={4} start="icon" end="menu" />
}
