import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsWorkspace2: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsWorkspace2Skeleton() {
  return <SettingsRowsSkeleton count={4} start="avatar" end="select" />
}
