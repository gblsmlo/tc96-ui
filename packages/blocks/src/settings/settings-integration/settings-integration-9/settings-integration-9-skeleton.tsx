import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsIntegration9: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsIntegration9Skeleton() {
  return <SettingsRowsSkeleton count={4} start="avatar" end="switch" />
}
