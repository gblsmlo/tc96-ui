import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsIntegration1: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsIntegration1Skeleton() {
  return <SettingsRowsSkeleton count={3} end="switch" />
}
