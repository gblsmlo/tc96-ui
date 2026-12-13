import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAccount1: grey bars in the shape of the avatar
 * and field rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsAccount1Skeleton() {
  return (
    <>
      <SettingsRowsSkeleton count={1} start="avatar" end="button" />
      <SettingsRowsSkeleton count={2} end="none" />
    </>
  )
}
