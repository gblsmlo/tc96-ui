import { viewSettingsLabels } from '@tc96/primitives/lib/vocabulary'
import type { ViewSettings5Labels } from './types'

export const defaultViewSettings5Labels: ViewSettings5Labels = {
  activeFilters: (count) =>
    count === 1
      ? 'Filtrar, 1 filtro ativo'
      : `Filtrar, ${count} filtros ativos`,
  clearFilters: viewSettingsLabels.clearFilters,
  filter: 'Filtrar',
  filterSection: 'Filtrar por',
  group: 'Agrupar',
  groupSection: viewSettingsLabels.groupBy,
  layout: 'Layout',
  layoutSection: 'Exibir como',
  sort: 'Ordenar',
  sortSection: viewSettingsLabels.sortBy,
}
