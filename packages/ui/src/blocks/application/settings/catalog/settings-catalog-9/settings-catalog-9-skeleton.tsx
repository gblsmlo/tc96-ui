import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsCatalog9: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsCatalog9Skeleton() {
  return <SettingsRowsSkeleton count={4} description={false} end="menu" />
}
