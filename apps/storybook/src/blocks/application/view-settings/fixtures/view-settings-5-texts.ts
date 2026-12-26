import { viewSettingsLabels } from '../../../../config/vocabulary.ts'
import type { ViewSettings5Labels } from '@tc96/blocks/application/view-settings/view-settings-5/types'

const labels: ViewSettings5Labels = {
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

export const viewSettings5PtBr = { labels }
