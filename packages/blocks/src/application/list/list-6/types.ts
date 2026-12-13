import type { ListLoadLabels, ListLoadProps } from '../shared/types'
export type List6MoverStatus = 'delayed' | 'halted' | 'live'

export interface List6Mover {
  change: number
  id: string
  name: string
  price: number
  status: List6MoverStatus
}

export interface List6Labels extends ListLoadLabels {
  columnChange: string
  columnName: string
  columnPrice: string
  columnStatus: string
  emptyDescription: string
  emptyTitle: string
  noResultDescription: string
  noResultTitle: string
  search: string
  searchPlaceholder: string
  statuses: Record<List6MoverStatus, string>
  title: string
}

export interface List6Props extends ListLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** ISO 4217 code of the amounts; defaults to `BRL`. */
  currency?: string
  /** Overrides any of the block texts. */
  labels?: Partial<List6Labels>
  /** BCP 47 locale of the amounts and dates; defaults to `pt-BR`. */
  locale?: string
  /** Rows of the table in display order; the app filters them by `query`. An empty list renders the empty state, or the no-result state while a query is set. */
  movers: readonly List6Mover[]
  /** Called with the text of the search field on every change. */
  onQueryChange: (query: string) => void
  /** Current text of the search field. */
  query: string
}
