import {
  SettingsCollapsedSkeleton,
  SettingsRowsSkeleton,
} from '../../shared/settings-skeleton'

/**
 * Loading placeholder of SettingsCatalog9: grey bars in the shape of its
 * sections and rows, shown while `pending` is true. It renders no data and no
 * handlers.
 */
export function SettingsCatalog9Skeleton() {
  return (
    <>
      <SettingsCollapsedSkeleton key="group-0">
        <SettingsRowsSkeleton count={1} description={false} end="menu" />
      </SettingsCollapsedSkeleton>
      <SettingsCollapsedSkeleton key="group-1">
        {null}
      </SettingsCollapsedSkeleton>
      <SettingsCollapsedSkeleton key="group-2">
        <SettingsRowsSkeleton count={1} description={false} end="menu" />
      </SettingsCollapsedSkeleton>
    </>
  )
}
