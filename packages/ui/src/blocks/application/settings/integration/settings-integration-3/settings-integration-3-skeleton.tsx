import { SettingsTableSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsIntegration3: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsIntegration3Skeleton() {
  return <SettingsTableSkeleton columns={6} rows={3} />
}
