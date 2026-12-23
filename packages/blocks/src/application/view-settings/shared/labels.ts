import { viewSettingsLabels } from '@tc96/primitives/lib/vocabulary'
import type { ViewSettingsBlockLabels, ViewSettingsFilterValues } from './types'

export const defaultViewSettingsLabels: ViewSettingsBlockLabels = {
  clear: viewSettingsLabels.clearFilters,
  comfortable: 'Comfortable',
  compact: 'Compact',
  density: 'Density',
  display: viewSettingsLabels.display,
  filters: viewSettingsLabels.filters,
  reset: 'Reset',
  save: viewSettingsLabels.savePreference,
  sort: viewSettingsLabels.sortBy,
  trigger: viewSettingsLabels.display,
}

export const resolveViewSettingsLabels = (
  labels?: Partial<ViewSettingsBlockLabels>,
): ViewSettingsBlockLabels => ({ ...defaultViewSettingsLabels, ...labels })

export const countActiveFilters = (values: ViewSettingsFilterValues) =>
  Object.values(values).reduce((count, selected) => count + selected.length, 0)
