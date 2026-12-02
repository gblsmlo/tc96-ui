export interface GridPerson {
  id: string
  imageUrl?: string
  label: string
}

export interface GridFormatProps {
  /** ISO currency code of the amounts, `BRL` by default. */
  currency?: string
  /** BCP 47 locale used to format dates and numbers. */
  locale?: string
}

export interface GridLoadLabels {
  errorDescription: string
  errorTitle: string
  loading: string
  retry: string
}

export interface GridLoadProps {
  /** Shows the error state in place of the data. */
  error?: boolean
  /** Called when the user retries after an error. */
  onRetry?: () => void
  /** Shows the loading state in place of the data. */
  pending?: boolean
}

export type GridSortDirection = 'asc' | 'desc'

export interface GridSort<TKey extends string> {
  direction: GridSortDirection
  key: TKey
}

export type GridColumnVisibility<TKey extends string> = Partial<
  Record<TKey, boolean>
>

export interface GridView {
  id: string
  label: string
}

export interface GridViewProps {
  /** Id of the selected view. */
  activeViewId?: string
  /** Called with the new view when the user changes it. */
  onViewChange?: (viewId: string) => void
  /** Called when the user creates a view. */
  onViewCreate?: () => void
  /** Views the view switcher offers. */
  views?: GridView[]
}

export interface GridViewLabels {
  viewCreate: string
  viewSearch: string
  viewSearchPlaceholder: string
  viewSelect: string
  views: string
  viewsEmpty: string
}

export type GridDensity = 'compact' | 'extra-tall' | 'medium' | 'short' | 'tall'

export interface GridSettingsLabels {
  clearSort: string
  densities: Record<GridDensity, string>
  settingsWithFilters: (settings: string, activeFilters: number) => string
  sortOption: (column: string, direction: GridSortDirection) => string
}
