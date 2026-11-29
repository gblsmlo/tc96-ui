import type { Decorator } from '@storybook/react-vite'
import { viewSettingsLabels } from '@tc96/ui/lib/vocabulary'
import type {
  RecordGroupFilterField,
  RecordGroupFilterOption,
  RecordGroupFilterValues,
  RecordGroupVariant,
} from '@tc96/ui/patterns/records/group/core'
import { useState } from 'react'
import { fn } from 'storybook/test'

export interface ShellControls {
  add: boolean
  empty: boolean
  error: boolean
  filter: boolean
  loading: boolean
  onAdd: (itemId?: string) => void
  onViewAll: () => void
  variant: RecordGroupVariant
  viewAll: boolean
}

export const shellArgs: ShellControls = {
  add: true,
  empty: false,
  error: false,
  filter: true,
  loading: false,
  onAdd: fn(),
  onViewAll: fn(),
  variant: 'plain',
  viewAll: true,
}

export const shellArgTypes = {
  add: { control: 'boolean', description: 'Passes `onAdd`.' },
  empty: { control: 'boolean', description: 'Passes no rows.' },
  error: { control: 'boolean', description: 'Passes `error`.' },
  filter: { control: 'boolean', description: 'Passes `filter`.' },
  loading: { control: 'boolean', description: 'Passes `loading`.' },
  onAdd: { table: { disable: true } },
  onViewAll: { table: { disable: true } },
  variant: {
    control: 'inline-radio',
    description: 'The `RecordGroup` variant.',
    options: ['plain', 'inset', 'card'],
  },
  viewAll: { control: 'boolean', description: 'Passes `onViewAll`.' },
} as const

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

export const shellErrorMessage = 'Não foi possível carregar os dados.'

interface StoryFilterConfig<TRow> {
  compare?: (a: TRow, b: TRow, sort: string) => number
  filters?: readonly RecordGroupFilterField[]
  rows: readonly TRow[]
  sortOptions?: readonly RecordGroupFilterOption[]
  fieldOf?: (row: TRow, filterId: string) => string
}

export function useStoryFilter<TRow>({
  compare,
  filters = [],
  rows,
  sortOptions,
  fieldOf,
}: StoryFilterConfig<TRow>) {
  const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>({})
  const [sortValue, setSortValue] = useState(sortOptions?.[0]?.value)
  const visible = rows.filter((row) =>
    filters.every(({ id }) => {
      const selected = filterValues[id] ?? []
      return (
        selected.length === 0 || selected.includes(fieldOf?.(row, id) ?? '')
      )
    }),
  )
  const sorted =
    compare && sortValue
      ? [...visible].sort((a, b) => compare(a, b, sortValue))
      : visible

  return {
    filter: {
      filters,
      filterValues,
      onFilterValuesChange: setFilterValues,
      onSortChange: setSortValue,
      sortOptions,
      sortValue,
    },
    rows: sorted,
  }
}

export function shellProps<TFilter>(controls: ShellControls, filter: TFilter) {
  return {
    error: controls.error ? shellErrorMessage : undefined,
    filter: controls.filter ? filter : undefined,
    loading: controls.loading,
    onAdd: controls.add ? controls.onAdd : undefined,
    onViewAll: controls.viewAll ? controls.onViewAll : undefined,
    variant: controls.variant,
  }
}
