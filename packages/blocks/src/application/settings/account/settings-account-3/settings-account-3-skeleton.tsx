import { SettingsTableSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAccount3: grey bars in the shape of the
 * invoices table, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsAccount3Skeleton() {
  return <SettingsTableSkeleton columns={4} rows={4} />
}
