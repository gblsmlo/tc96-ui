import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type {
  DashboardFormatProps,
  DashboardHeaderLabels,
  DashboardHeaderProps,
} from '../../shared/types'

export type FinanceDashboard2TotalId =
  'expenses' | 'income' | 'saved' | 'savingsRate'

/** Whether a change against the period before helps or hurts the person. */
export type FinanceDashboard2ChangeTone = 'better' | 'same' | 'worse'

export interface FinanceDashboard2Amount {
  /** Amount of the period, in cents. */
  cents: number
  /**
   * Change against the period before, as a ratio of its amount: `0.08` is 8%
   * more. Left out when the period before has nothing to compare with.
   */
  change?: number
}

export interface FinanceDashboard2Share {
  /**
   * Change against the period before, as a ratio of its share: `0.08` is 8%
   * more. Left out when the period before has nothing to compare with.
   */
  change?: number
  /** Share as a ratio: `0.25` is 25%; `null` when the period had no income. */
  ratio: number | null
}

export interface FinanceDashboard2Totals {
  /** Everything spent in the period. */
  expenses: FinanceDashboard2Amount
  /** Everything received in the period. */
  income: FinanceDashboard2Amount
  /** What was left of the income after the expenses; negative when more was spent. */
  saved: FinanceDashboard2Amount
  /** Share of the income that was saved. */
  savingsRate: FinanceDashboard2Share
}

export interface FinanceDashboard2Month {
  expensesCents: number
  incomeCents: number
  /** The month, as `YYYY-MM`. */
  month: string
  /** What was left of the month; negative when more was spent than received. */
  savedCents: number
}

export interface FinanceDashboard2Category {
  /** Expenses of the category in the period, in cents. */
  cents: number
  /**
   * Change against the period before, as a ratio of its amount: `0.08` is 8%
   * more. Left out when the category had no expense in the period before.
   */
  change?: number
  id: string
  name: string
  /** Expenses of the same category in the period before, in cents. */
  previousCents: number
}

export interface FinanceDashboard2Expense {
  amountCents: number
  /** Name of the category of the expense. */
  category: string
  /** The day of the expense, as `YYYY-MM-DD`. */
  date: string
  id: string
  title: string
}

export interface FinanceDashboard2MonthSummaryItem {
  expenses: string
  income: string
  month: string
  saved: string
}

export interface FinanceDashboard2CategorySummaryItem {
  current: string
  name: string
  previous: string
}

/**
 * User-visible and screen-reader strings of FinanceDashboard2; pass a partial
 * object to override the English defaults.
 */
export interface FinanceDashboard2Labels extends DashboardHeaderLabels {
  categoriesEmpty: string
  categoriesLabel: string
  categoriesSummary: (items: FinanceDashboard2CategorySummaryItem[]) => string
  categoriesTitle: string
  categoryTooltip: (name: string, current: string, previous: string) => string
  /** Words beside the change of a total, so that color is not what tells a good change from a bad one. */
  changeTone: Record<FinanceDashboard2ChangeTone, string>
  columnCategory: string
  columnChange: string
  columnCurrent: string
  columnPrevious: string
  emptyDescription: string
  emptyTitle: string
  errorDescription: string
  errorTitle: string
  expenseMeta: (category: string, date: string) => string
  expensesEmpty: string
  expensesSeries: string
  expensesTitle: string
  incomeSeries: string
  loading: string
  monthsEmpty: string
  monthsLabel: string
  monthsSummary: (items: FinanceDashboard2MonthSummaryItem[]) => string
  monthsTitle: string
  /** Shown in place of a change when the period before has nothing to compare with. */
  noComparison: string
  noData: string
  openCategory: (name: string) => string
  openExpense: (title: string) => string
  retry: string
  savedSeries: string
  seriesLegend: string
  totals: Record<FinanceDashboard2TotalId, string>
  totalsTitle: string
  /** Words screen readers hear before the change of a total or a category. */
  trend: TrendIndicatorLabels
}

export interface FinanceDashboard2Props
  extends DashboardFormatProps, DashboardHeaderProps {
  /**
   * Expenses of the period by category, each with the same category in the
   * period before, in the order they are shown.
   */
  categories: FinanceDashboard2Category[]
  /** Extra classes merged onto the root element. */
  className?: string
  /** Replaces the content with the error state and its retry action. */
  error?: boolean
  /**
   * Partial override of the default user-visible and screen-reader strings;
   * omitted keys keep the defaults.
   */
  labels?: Partial<FinanceDashboard2Labels>
  /** Largest expenses of the period, in the order they are shown. */
  largestExpenses: FinanceDashboard2Expense[]
  /** Income, expenses and what was left of each month of the period. */
  months: FinanceDashboard2Month[]
  /**
   * Called with the id of the category the user opens; the category names are
   * buttons only when provided.
   */
  onCategoryOpen?: (categoryId: string) => void
  /**
   * Called with the id of the expense the user opens; the expense titles are
   * buttons only when provided.
   */
  onExpenseOpen?: (expenseId: string) => void
  /** Called when the retry button of the error state is pressed. */
  onRetry?: () => void
  /** Replaces the content with the loading state. */
  pending?: boolean
  /**
   * Income, expenses, what was saved and the share of the income that was
   * saved, each with its change against the period before.
   */
  totals?: FinanceDashboard2Totals
}
