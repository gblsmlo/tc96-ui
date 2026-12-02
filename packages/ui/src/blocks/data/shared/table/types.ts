export interface TablePerson {
  id: string
  imageUrl?: string
  label: string
}

export interface TableFormatProps {
  /** ISO currency code of the amounts, `BRL` by default. */
  currency?: string
  /** BCP 47 locale used to format dates and numbers. */
  locale?: string
}

export interface TableLoadLabels {
  errorDescription: string
  errorTitle: string
  loading: string
  retry: string
}

export interface TableLoadProps {
  /** Shows the error state in place of the data. */
  error?: boolean
  /** Called when the user retries after an error. */
  onRetry?: () => void
  /** Shows the loading state in place of the data. */
  pending?: boolean
}

export type TableSortDirection = 'asc' | 'desc'

export interface TableSort<TKey extends string> {
  direction: TableSortDirection
  key: TKey
}

export type TableColumnVisibility<TKey extends string> = Partial<
  Record<TKey, boolean>
>

export interface TableView {
  id: string
  label: string
}

export interface TableViewProps {
  /** Id of the selected view. */
  activeViewId?: string
  /** Called with the new view when the user changes it. */
  onViewChange?: (viewId: string) => void
  /** Called when the user creates a view. */
  onViewCreate?: () => void
  /** Views the view switcher offers. */
  views?: TableView[]
}

export interface TableViewLabels {
  viewCreate: string
  viewSearch: string
  viewSearchPlaceholder: string
  viewSelect: string
  views: string
  viewsEmpty: string
}

export type TableDensity =
  | 'compact'
  | 'extra-tall'
  | 'medium'
  | 'short'
  | 'tall'

export interface TableSettingsLabels {
  clearSort: string
  densities: Record<TableDensity, string>
  settingsWithFilters: (settings: string, activeFilters: number) => string
  sortOption: (column: string, direction: TableSortDirection) => string
}
