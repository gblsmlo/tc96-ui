import { viewSettingsLabels } from './vocabulary.ts'
import type { RecordPreview1 } from '@tc96/blocks/application/record-preview/record-preview-1'
import type { ComponentProps } from 'react'

export const recordGroupLabels: ComponentProps<
  typeof RecordPreview1
>['groupLabels'] = {
  add: 'Adicionar',
  clearFilters: viewSettingsLabels.clearFilters,
  empty: 'Nada aqui ainda',
  filter: 'Filtrar',
  filters: viewSettingsLabels.filters,
  itemActions: 'Ações',
  loading: 'Carregando',
  noMatches: 'Nada corresponde aos filtros',
  sort: 'Ordenar',
  viewAll: 'Ver tudo',
}
