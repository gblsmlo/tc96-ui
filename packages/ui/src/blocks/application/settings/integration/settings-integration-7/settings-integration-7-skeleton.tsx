import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsIntegration7: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsIntegration7Skeleton() {
  return <SettingsRowsSkeleton count={5} start="avatar" end="button" />
}
