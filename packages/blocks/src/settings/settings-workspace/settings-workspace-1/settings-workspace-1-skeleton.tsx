import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsWorkspace1: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsWorkspace1Skeleton() {
  return (
    <>
      <SettingsRowsSkeleton count={1} start="avatar" end="button" />
      <SettingsRowsSkeleton count={3} end="select" />
    </>
  )
}
