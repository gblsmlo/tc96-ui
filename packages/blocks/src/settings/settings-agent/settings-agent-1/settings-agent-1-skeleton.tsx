import { SettingsRowsSkeleton } from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsAgent1: grey bars in the shape of the avatar,
 * name and description rows, shown while `pending` is true. It renders no data
 * and no handlers.
 */
export function SettingsAgent1Skeleton({
  avatar,
}: Readonly<{ avatar: boolean }>) {
  return <SettingsRowsSkeleton count={avatar ? 3 : 2} end="select" />
}
