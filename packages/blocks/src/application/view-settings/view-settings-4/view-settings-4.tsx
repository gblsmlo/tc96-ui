'use client'

import { ListIcon, RowsIcon } from '@phosphor-icons/react'
import { MenuSeparator } from '@tc96/primitives/menu'
import {
  ViewSettings,
  ViewSettingsFilterSection,
} from '@tc96/patterns/collection-toolbar/view-settings/components'
import { countActiveFilters, resolveViewSettingsLabels } from '../shared/labels'
import { ViewSettingsDisplaySection } from '../shared/view-settings-display-section'
import type { ViewSettings4Props } from './types'

const densityIcons = {
  comfortable: <RowsIcon aria-hidden="true" />,
  compact: <ListIcon aria-hidden="true" />,
}

/**
 * The view settings menu of `ViewSettings2` with an icon on every layout and
 * density option. Composes `ViewSettings`, `ViewSettingsFilterSection` and
 * `MenuSeparator`. It keeps no state; the app controls every value.
 */
export function ViewSettings4<TMode extends string, TSort extends string>({
  className,
  density,
  filters,
  filterValues,
  labels: labelOverrides,
  mode,
  modes,
  onClearFilters,
  onDensityChange,
  onFilterValuesChange,
  onModeChange,
  onReset,
  onSavePreference,
  onSortChange,
  resetDisabled,
  savePreferenceDisabled,
  sort,
  sortOptions,
}: Readonly<ViewSettings4Props<TMode, TSort>>) {
  const labels = resolveViewSettingsLabels(labelOverrides)

  return (
    <ViewSettings
      activeFilterCount={countActiveFilters(filterValues)}
      className={className}
      clearLabel={labels.clear}
      label={labels.trigger}
      mode={mode}
      modes={modes}
      onClearFilters={onClearFilters}
      onModeChange={onModeChange}
      onReset={onReset}
      onSavePreference={onSavePreference}
      resetDisabled={resetDisabled}
      resetLabel={labels.reset}
      savePreferenceDisabled={savePreferenceDisabled}
      savePreferenceLabel={labels.save}
    >
      <ViewSettingsDisplaySection
        density={density}
        densityIcons={densityIcons}
        labels={labels}
        onDensityChange={onDensityChange}
        onSortChange={onSortChange}
        sort={sort}
        sortOptions={sortOptions}
      />
      <MenuSeparator />
      <ViewSettingsFilterSection
        filters={filters}
        filterValues={filterValues}
        label={labels.filters}
        onFilterValuesChange={onFilterValuesChange}
      />
    </ViewSettings>
  )
}
