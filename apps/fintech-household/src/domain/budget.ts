import { inMonth } from './months.ts'
import type {
  BudgetLine,
  BudgetProgress,
  BudgetStatus,
  Category,
  Cents,
  FinancialMonth,
  Transaction,
} from './types.ts'

const statusOf = (actualCents: Cents, plannedCents: Cents): BudgetStatus => {
  if (actualCents > plannedCents) return 'over'
  return plannedCents > 0 && actualCents * 100 >= plannedCents * 80
    ? 'warning'
    : 'ok'
}

interface BudgetInput {
  categories: readonly Category[]
  financialMonth: FinancialMonth
  /** Lines of other months are left out. */
  lines: readonly BudgetLine[]
  transactions: readonly Transaction[]
}

/** One progress for each line of the month, in the order of the lines. */
export function budgetProgress({
  categories,
  financialMonth,
  lines,
  transactions,
}: BudgetInput): BudgetProgress[] {
  const dated = transactions.filter(({ date }) => inMonth(date, financialMonth))

  return lines
    .filter(({ month }) => month === financialMonth.month)
    .flatMap(({ categoryId, plannedCents }) => {
      const category = categories.find(({ id }) => id === categoryId)
      if (!category) return []
      const { direction } = category
      const family = new Set([
        categoryId,
        ...categories
          .filter(({ parentId }) => parentId === categoryId)
          .map(({ id }) => id),
      ])
      const own = dated.filter(
        (transaction) =>
          transaction.kind === direction &&
          transaction.categoryId !== null &&
          family.has(transaction.categoryId),
      )
      const totalOf = (status: Transaction['status']) =>
        own
          .filter((transaction) => transaction.status === status)
          .reduce((total, { amountCents }) => total + amountCents, 0)
      const actualCents = totalOf('settled')
      return {
        actualCents,
        categoryId,
        direction,
        expectedCents: totalOf('expected'),
        plannedCents,
        remainingCents: plannedCents - actualCents,
        status:
          direction === 'income' ? 'ok' : statusOf(actualCents, plannedCents),
      }
    })
}

const severity: Record<BudgetStatus, number> = { ok: 0, over: 2, warning: 1 }

/** The event of a line that got worse, or null when it crossed no limit. */
export function budgetAlert(
  before: Pick<BudgetProgress, 'status'> | undefined,
  after: Pick<BudgetProgress, 'status'>,
): 'budget_over' | 'budget_warning' | null {
  if (severity[after.status] <= severity[before?.status ?? 'ok']) return null
  return after.status === 'over' ? 'budget_over' : 'budget_warning'
}
