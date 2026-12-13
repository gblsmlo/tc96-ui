import { viewSettingsLabels } from '@tc96/primitives/lib/vocabulary'
import type { ViewSettingsBlockLabels, ViewSettingsFilterValues } from './types'

export const defaultViewSettingsLabels: ViewSettingsBlockLabels = {
  clear: viewSettingsLabels.clearFilters,
  comfortable: 'Confortável',
  compact: 'Compacta',
  density: 'Densidade',
  display: viewSettingsLabels.display,
  filters: viewSettingsLabels.filters,
  reset: 'Redefinir',
  save: viewSettingsLabels.savePreference,
  sort: viewSettingsLabels.sortBy,
  trigger: viewSettingsLabels.display,
}

export const resolveViewSettingsLabels = (
  labels?: Partial<ViewSettingsBlockLabels>,
): ViewSettingsBlockLabels => ({ ...defaultViewSettingsLabels, ...labels })

export const countActiveFilters = (values: ViewSettingsFilterValues) =>
  Object.values(values).reduce((count, selected) => count + selected.length, 0)
