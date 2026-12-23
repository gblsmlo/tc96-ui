'use client'

import { RowsIcon, SortAscendingIcon } from '@phosphor-icons/react'
import {
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/patterns/collection-toolbar/view-settings/components'
import type { ReactNode } from 'react'
import type {
  ViewSettingsBlockLabels,
  ViewSettingsDensity,
  ViewSettingsDisplayProps,
} from './types'

export interface ViewSettingsDisplaySectionProps<
  TSort extends string,
> extends ViewSettingsDisplayProps<TSort> {
  /** Icons shown beside the density options. */
  densityIcons?: Readonly<Record<ViewSettingsDensity, ReactNode>>
  /** Overrides for the block texts; keys left out keep the English defaults. */
  labels: ViewSettingsBlockLabels
}

/**
 * The Display section shared by the view settings blocks: the density and the
 * sort as submenus. Composes `ViewSettingsSection` and `ViewSettingsSubmenu`
 * from the patterns. It keeps no state.
 */
export function ViewSettingsDisplaySection<TSort extends string>({
  density,
  densityIcons,
  labels,
  onDensityChange,
  onSortChange,
  sort,
  sortOptions,
}: Readonly<ViewSettingsDisplaySectionProps<TSort>>) {
  return (
    <ViewSettingsSection label={labels.display}>
      <ViewSettingsSubmenu
        icon={RowsIcon}
        label={labels.density}
        onValueChange={onDensityChange}
        options={[
          {
            icon: densityIcons?.comfortable,
            label: labels.comfortable,
            value: 'comfortable',
          },
          {
            icon: densityIcons?.compact,
            label: labels.compact,
            value: 'compact',
          },
        ]}
        value={density}
      />
      <ViewSettingsSubmenu
        icon={SortAscendingIcon}
        label={labels.sort}
        onValueChange={onSortChange}
        options={sortOptions}
        value={sort}
      />
    </ViewSettingsSection>
  )
}
