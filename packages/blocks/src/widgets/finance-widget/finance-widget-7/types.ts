import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'
export type FinanceWidget7MoverStatus = 'delayed' | 'halted' | 'live'

export interface FinanceWidget7Mover {
  change: number
  id: string
  name: string
  price: number
  status: FinanceWidget7MoverStatus
}

export interface FinanceWidget7Labels extends WidgetLoadLabels {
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
  statuses: Record<FinanceWidget7MoverStatus, string>
  title: string
}

export interface FinanceWidget7Props extends WidgetLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** ISO 4217 code of the amounts; defaults to `BRL`. */
  currency?: string
  /** Overrides any of the block texts. */
  labels?: Partial<FinanceWidget7Labels>
  /** BCP 47 locale of the amounts and dates; defaults to `en-US`. */
  locale?: string
  /** Rows of the table in display order; the app filters them by `query`. An empty list renders the empty state, or the no-result state while a query is set. */
  movers: readonly FinanceWidget7Mover[]
  /** Called with the text of the search field on every change. */
  onQueryChange: (query: string) => void
  /** Current text of the search field. */
  query: string
}
