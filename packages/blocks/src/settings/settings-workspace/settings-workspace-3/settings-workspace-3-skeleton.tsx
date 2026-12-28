import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsWorkspace3: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsWorkspace3Skeleton() {
  return <SettingsRowsSkeleton count={1} start="icon" end="button" />
}
