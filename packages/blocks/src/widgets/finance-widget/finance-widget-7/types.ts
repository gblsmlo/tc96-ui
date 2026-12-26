import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'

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
  /** Accessible name of the filter button while statuses are chosen; receives how many. */
  activeFilters: (count: number) => string
  clearFilters: string
  /** Accessible name of the filter button. */
  filter: string
  noResultTitle: string
  statuses: Record<FinanceWidget7MoverStatus, string>
  title: string
  /** Words screen readers hear before each change. Defaults to `Up`, `No change` and `Down`. */
  trend?: TrendIndicatorLabels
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
  /** Rows of the table in display order; the app filters them by `statusFilter`. An empty list renders the empty state, or the no-result state while a status is chosen. */
  movers: readonly FinanceWidget7Mover[]
  /** Called with the chosen statuses; without it the filter button is not rendered. */
  onStatusFilterChange?: (
    statuses: readonly FinanceWidget7MoverStatus[],
  ) => void
  /** Statuses checked in the filter menu; empty shows every status. */
  statusFilter?: readonly FinanceWidget7MoverStatus[]
}
