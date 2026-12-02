import type { Decorator } from '@storybook/react-vite'
import { viewSettingsLabels } from '@tc96/ui/lib/vocabulary'
import type {
  RecordGroupFilterField,
  RecordGroupFilterOption,
} from '@tc96/ui/patterns/records/group/core'
import { fn } from 'storybook/test'

export const shellDecorators: Decorator[] = [
  (Story) => (
    <div className="w-105 max-w-full">
      <Story />
    </div>
  ),
]

export const shellLabels = {
  add: 'Adicionar',
  clearFilters: viewSettingsLabels.clearFilters,
  filter: 'Filtrar',
  filters: viewSettingsLabels.filters,
  loading: 'Carregando',
  noMatches: 'Nada corresponde aos filtros',
  sort: 'Ordenar',
  viewAll: 'Ver tudo',
}

export function shellFilter(
  filters: readonly RecordGroupFilterField[],
  sortOptions: readonly RecordGroupFilterOption[],
) {
  return {
    filters,
    filterValues: {},
    onFilterValuesChange: fn(),
    onSortChange: fn(),
    sortOptions,
    sortValue: sortOptions[0]?.value,
  }
}
