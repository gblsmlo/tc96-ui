import { SettingsTableSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsIntegration8: grey bars in the shape of its
 * table, shown while `pending` is true. It renders no data and no handlers.
 */
export function SettingsIntegration8Skeleton() {
  return <SettingsTableSkeleton columns={4} rows={6} />
}
