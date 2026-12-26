import { viewSettingsLabels } from '../../../../config/vocabulary.ts'
import type {
  ViewSettingsBlockLabels,
  ViewSettingsFilterValues,
} from '@tc96/blocks/application/view-settings/shared/types'

export const viewSettingsBlockLabels: ViewSettingsBlockLabels = {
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

export const countActiveFilters = (values: ViewSettingsFilterValues) =>
  Object.values(values).reduce((count, selected) => count + selected.length, 0)
