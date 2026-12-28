import { SettingsTableSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAgent4: grey bars in the shape of its table,
 * shown while `pending` is true. It renders no data and no handlers.
 */
export function SettingsAgent4Skeleton() {
  return <SettingsTableSkeleton columns={3} rows={4} />
}
