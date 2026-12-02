import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsRolePermission1: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsRolePermission1Skeleton() {
  return <SettingsRowsSkeleton count={6} end="switch" />
}
