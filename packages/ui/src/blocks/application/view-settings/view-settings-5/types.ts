import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import type {
  ViewSettingsMode,
  ViewSettingsOption,
} from '@tc96/ui/patterns/collection-toolbar/view-settings/components'

export interface ViewSettings5Filter {
  icon: PhosphorIcon
  id: string
  label: string
  options: readonly ViewSettingsOption[]
}

export type ViewSettings5FilterValues = Readonly<Record<string, string | null>>

export interface ViewSettings5Labels {
  activeFilters: (count: number) => string
  clearFilters: string
  filter: string
  filterSection: string
  group: string
  groupSection: string
  layout: string
  layoutSection: string
  sort: string
  sortSection: string
}

export interface ViewSettings5Props<
  TMode extends string = string,
  TSort extends string = string,
  TGroup extends string = string,
> {
  /**
   * The filters offered, each with its options; the filter menu appears only
   * with filters and `onFilterValuesChange`.
   */
  filters?: readonly ViewSettings5Filter[]
  /**
   * The selected option per filter id, or null; drives the active filter
   * count.
   */
  filterValues?: ViewSettings5FilterValues
  /** The selected grouping. */
  groupBy?: TGroup
  /**
   * The grouping options; the grouping menu appears only with options and
   * `onGroupByChange`.
   */
  groupOptions?: readonly ViewSettingsOption<TGroup>[]
  /** Overrides for the block texts; keys left out keep the pt-BR defaults. */
  labels?: Partial<ViewSettings5Labels>
  /** The selected layout. */
  mode: TMode
  /** The layouts offered, each with an icon and a label. */
  modes: readonly ViewSettingsMode<TMode>[]
  /**
   * Called when Limpar filtros is chosen; without it the item is not rendered.
   */
  onClearFilters?: () => void
  /** Called with the full selection when a filter changes. */
  onFilterValuesChange?: (values: ViewSettings5FilterValues) => void
  /** Called with the chosen grouping. */
  onGroupByChange?: (groupBy: TGroup) => void
  /** Called with the chosen layout. */
  onModeChange: (mode: TMode) => void
  /** Called with the chosen sort. */
  onSortChange?: (sort: TSort) => void
  /** The selected sort. */
  sort?: TSort
  /**
   * The sort options; the sort menu appears only with options and
   * `onSortChange`.
   */
  sortOptions?: readonly ViewSettingsOption<TSort>[]
}
