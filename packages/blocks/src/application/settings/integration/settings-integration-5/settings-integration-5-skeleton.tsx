import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsIntegration5: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsIntegration5Skeleton() {
  return <SettingsRowsSkeleton count={3} start="avatar" end="button" />
}
