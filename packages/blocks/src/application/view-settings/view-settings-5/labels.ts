import { viewSettingsLabels } from '@tc96/primitives/lib/vocabulary'
import type { ViewSettings5Labels } from './types'

export const defaultViewSettings5Labels: ViewSettings5Labels = {
  activeFilters: (count) =>
    count === 1 ? 'Filter, 1 active filter' : `Filter, ${count} active filters`,
  clearFilters: viewSettingsLabels.clearFilters,
  filter: 'Filter',
  filterSection: 'Filter by',
  group: 'Group',
  groupSection: viewSettingsLabels.groupBy,
  layout: 'Layout',
  layoutSection: 'Display as',
  sort: 'Sort',
  sortSection: viewSettingsLabels.sortBy,
}
