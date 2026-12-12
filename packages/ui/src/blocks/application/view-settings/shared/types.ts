import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import type {
  ViewSettingsFilter,
  ViewSettingsFilterValues,
  ViewSettingsMode,
  ViewSettingsOption,
} from '@tc96/ui/patterns/collection-toolbar/view-settings/components'
import type { ReactNode } from 'react'

export type ViewSettingsDensity = 'comfortable' | 'compact'

export type {
  ViewSettingsFilter,
  ViewSettingsFilterOption,
  ViewSettingsFilterValues,
} from '@tc96/ui/patterns/collection-toolbar/view-settings/components'

export interface ViewSettingsBlockLabels {
  clear: string
  comfortable: string
  compact: string
  density: string
  display: string
  filters: string
  reset: string
  save: string
  sort: string
  trigger: string
}

export interface ViewSettingsDisplayProps<TSort extends string = string> {
  /** The selected row density. */
  density: ViewSettingsDensity
  /** Called with the new density. */
  onDensityChange: (density: ViewSettingsDensity) => void
  /** Called with the chosen sort. */
  onSortChange: (sort: TSort) => void
  /** The selected sort. */
  sort: TSort
  /** The sort options offered in the submenu. */
  sortOptions: readonly ViewSettingsOption<TSort>[]
}

export interface ViewSettingsFiltersProps {
  /** The filters offered, each with its options. */
  filters: readonly ViewSettingsFilter[]
  /** The selected options per filter id; drives the active filter count. */
  filterValues: ViewSettingsFilterValues
  /**
   * Called when Limpar filtros is chosen; without it the item is not rendered.
   */
  onClearFilters?: () => void
  /** Called with the full selection when any filter changes. */
  onFilterValuesChange: (values: ViewSettingsFilterValues) => void
}

export interface ViewSettingsFooterProps {
  /** Called when Redefinir is chosen. */
  onReset?: () => void
  /** Called when Salvar preferência is chosen. */
  onSavePreference?: () => void
  /** Disables Redefinir, usually while nothing differs from the defaults. */
  resetDisabled?: boolean
  /**
   * Disables Salvar preferência, usually while nothing differs from the saved
   * one.
   */
  savePreferenceDisabled?: boolean
}

export interface ViewSettingsModesProps<TMode extends string = string> {
  /** The selected layout. */
  mode: TMode
  /** The layouts offered, each with an icon and a label. */
  modes: readonly ViewSettingsMode<TMode>[]
  /** Called with the chosen layout. */
  onModeChange: (mode: TMode) => void
}

export interface ViewSettingsBaseProps {
  /** Class names merged into the root element. */
  className?: string
  /** Overrides for the block texts; keys left out keep the pt-BR defaults. */
  labels?: Partial<ViewSettingsBlockLabels>
}
