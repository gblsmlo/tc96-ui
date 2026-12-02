import {
  SettingsCollapsedSkeleton,
  SettingsRowsSkeleton,
} from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsCatalog5: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsCatalog5Skeleton() {
  return (
    <>
      <SettingsCollapsedSkeleton key="group-0">
        <SettingsRowsSkeleton count={2} description={false} end="menu" />
      </SettingsCollapsedSkeleton>
      <SettingsCollapsedSkeleton key="group-1">
        <SettingsRowsSkeleton count={2} description={false} end="menu" />
      </SettingsCollapsedSkeleton>
      <SettingsCollapsedSkeleton key="group-2">
        <SettingsRowsSkeleton count={2} description={false} end="menu" />
      </SettingsCollapsedSkeleton>
    </>
  )
}
