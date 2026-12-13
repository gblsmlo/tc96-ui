import type { RenderLink } from '@tc96/primitives/render-anchor'
import type {
  DashboardBadgeData,
  DashboardBreadcrumbItem,
  DashboardFilterOption,
  DashboardFormatProps,
  DashboardOption,
  DashboardPagination,
} from '../shared/types'

export type Dashboard7MonthColumn = 'current' | 'forecast' | 'realized'

export interface Dashboard7Projection {
  cents: number
  date: string
}

export interface Dashboard7Balances {
  projections: Dashboard7Projection[]
  realizedCents: number
  scope: string
}

export interface Dashboard7RatioIndicator {
  detail: string
  ratio: number | null
}

export interface Dashboard7DaysIndicator {
  days: number | null
  detail: string
}

export interface Dashboard7TextIndicator {
  detail: string
  text: string | null
}

export interface Dashboard7Indicators {
  cashMargin?: Dashboard7RatioIndicator
  collectionDays?: Dashboard7DaysIndicator
  delinquency?: Dashboard7RatioIndicator
  runway?: Dashboard7TextIndicator
}

export interface Dashboard7CashFlowMonth {
  column: Dashboard7MonthColumn
  inflowCents: number
  month: string
  outflowCents: number
}

export interface Dashboard7CashFlowTotals {
  inflowCents: number
  outflowCents: number
  resultCents: number
}

export interface Dashboard7Receivables {
  openCents: number
  overdueCents: number
  receivedCents: number
  totalCents: number
}

export type Dashboard7CategoryKind = 'expense' | 'income'

export interface Dashboard7Category {
  cents: number
  id: string
  name: string
  share: number
}

export interface Dashboard7AccountBalance {
  cents: number
  href?: string
  id: string
  name: string
}

export interface Dashboard7Entry {
  amountCents: number
  description: string
  dueDate: string
  href?: string
  id: string
  kind: string
  status: DashboardBadgeData
}

export interface Dashboard7ClientMoney {
  heldCents: number
  href?: string
  id: string
  name: string
}

export type Dashboard7GridRowKind = 'line' | 'section' | 'total'

export interface Dashboard7GridRow {
  cells: (number | null)[]
  id: string
  kind: Dashboard7GridRowKind
  label: string
  selectable?: boolean
}

export interface Dashboard7GridMonth {
  column: Dashboard7MonthColumn
  month: string
}

export interface Dashboard7CashFlowGrid {
  months: Dashboard7GridMonth[]
  rows: Dashboard7GridRow[]
}

export interface Dashboard7FlowSummaryItem {
  inflow: string
  month: string
  outflow: string
  forecast: boolean
}

export interface Dashboard7AmountSummaryItem {
  label: string
  value: string
}

/**
 * User-visible and screen-reader strings of Dashboard7; pass a partial object
 * to override the pt-BR defaults.
 */
export interface Dashboard7Labels {
  account: string
  accountsEmpty: string
  accountsTitle: string
  balancesTitle: string
  breadcrumb: string
  cashFlowEmpty: string
  cashFlowLabel: string
  cashFlowSummary: (items: Dashboard7FlowSummaryItem[]) => string
  cashFlowTitle: string
  cashFlowTooltip: (
    month: string,
    series: string,
    value: string,
    forecast: boolean,
  ) => string
  cashMarginHelp: string
  cashMarginLabel: string
  categoriesEmpty: Record<Dashboard7CategoryKind, string>
  categoriesLabel: Record<Dashboard7CategoryKind, string>
  categoriesSummary: (items: Dashboard7AmountSummaryItem[]) => string
  categoriesTitle: string
  categoryKind: string
  categoryKinds: Record<Dashboard7CategoryKind, string>
  categoryTooltip: (name: string, value: string, share: string) => string
  cellEntries: (row: string, month: string, value: string) => string
  clientMoneyEmpty: string
  clientMoneyTitle: string
  collectionDaysHelp: string
  collectionDaysLabel: string
  columnBalance: string
  columnClient: string
  columnLine: string
  days: (count: number, formatted: string) => string
  delinquencyHelp: string
  delinquencyLabel: string
  description: string
  dueSoonEmpty: string
  dueSoonTitle: string
  emptyDescription: string
  emptyTitle: string
  entryMeta: (kind: string, date: string) => string
  errorDescription: string
  errorTitle: string
  export: string
  forecastSeries: string
  gridEmpty: string
  gridScroll: string
  gridTitle: string
  inflowSeries: string
  indicatorsTitle: string
  loading: string
  monthColumns: Record<Dashboard7MonthColumn, string>
  nextPage: string
  noData: string
  outflowSeries: string
  pageOf: (page: number, pageCount: number) => string
  pagination: string
  period: string
  previousPage: string
  projectedBalance: (date: string) => string
  projectedHelp: string
  realizedBalance: string
  realizedHelp: string
  receivablesLabel: string
  receivablesStates: Record<'open' | 'overdue' | 'received', string>
  receivablesSummary: (items: Dashboard7AmountSummaryItem[]) => string
  receivablesTitle: string
  receivablesTotal: string
  receivablesTooltip: (label: string, value: string) => string
  resultLabel: string
  retry: string
  runwayHelp: string
  runwayLabel: string
  seriesLegend: string
  title: string
}

export interface Dashboard7Props extends DashboardFormatProps {
  /** Id of the selected account. */
  account?: string
  /** Balance of each account. */
  accountBalances?: Dashboard7AccountBalance[]
  /** Options of the account filter. */
  accountOptions?: DashboardFilterOption[]
  /** Realized and projected balances. */
  balances?: Dashboard7Balances
  /** Trail rendered above the title; the last item is the current page. */
  breadcrumbs?: DashboardBreadcrumbItem[]
  /** Inflow and outflow per month. */
  cashFlow: Dashboard7CashFlowMonth[]
  /** Months and rows of the cash flow grid. */
  cashFlowGrid?: Dashboard7CashFlowGrid
  /** Totals of the cash flow period. */
  cashFlowTotals?: Dashboard7CashFlowTotals
  /** Kind of category shown in the category chart. */
  categoryKind?: Dashboard7CategoryKind
  /** Extra classes merged onto the root element. */
  className?: string
  /** Money held per client. */
  clientMoney?: Dashboard7ClientMoney[]
  /** Current page and page count of the client money table. */
  clientMoneyPagination?: DashboardPagination
  /** Entries due soon. */
  dueSoon: Dashboard7Entry[]
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /** Expenses grouped by category. */
  expenseByCategory: Dashboard7Category[]
  /** Income grouped by category. */
  incomeByCategory: Dashboard7Category[]
  /**
   * Financial indicators of the period: cash margin, runway, collection days
   * and delinquency.
   */
  indicators?: Dashboard7Indicators
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<Dashboard7Labels>
  /** Called with the account the user picks. */
  onAccountChange?: (account: string) => void
  /** Called with the category kind the user picks. */
  onCategoryKindChange?: (kind: Dashboard7CategoryKind) => void
  /** Called with the row id and month of the grid cell the user selects. */
  onCellSelect?: (rowId: string, month: string) => void
  /** Called with the client money page the user navigates to. */
  onClientMoneyPageChange?: (page: number) => void
  /**
   * Called with the period the user picks; the period select renders only with
   * `period` and `periodOptions`.
   */
  onPeriodChange?: (period: string) => void
  /** Called when the retry button of the error state is pressed. */
  onRetry?: () => void
  /** Disables the primary actions while a request runs. */
  pending?: boolean
  /** Value of the selected period. */
  period?: string
  /** Options of the period select. */
  periodOptions?: DashboardOption[]
  /** Receivables by status. */
  receivables?: Dashboard7Receivables
  /**
   * Builds the link element used for every `href`; defaults to a plain anchor,
   * pass a router link to navigate without a reload.
   */
  renderLink?: RenderLink
  /** IANA time zone used to show due dates. */
  timeZone?: string
}
