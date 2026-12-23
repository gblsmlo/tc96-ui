import { invoicesOf } from './invoices.ts'
import { inMonth } from './months.ts'
import type {
  Card,
  Cents,
  ClosingIssue,
  Day,
  FinancialMonth,
  MonthSummary,
  Transaction,
} from './types.ts'

interface ClosingInput {
  cards: readonly Card[]
  financialMonth: FinancialMonth
  today: Day
  transactions: readonly Transaction[]
}

/** What stops the month from closing; an empty list means it can close. */
export function closingIssues({
  cards,
  financialMonth,
  today,
  transactions,
}: ClosingInput): ClosingIssue[] {
  const { end } = financialMonth
  const dated = transactions.filter(({ date }) => inMonth(date, financialMonth))
  const expected = dated.filter(({ status }) => status === 'expected').length
  const uncategorized = dated.filter(
    ({ categoryId, kind }) =>
      categoryId === null && (kind === 'expense' || kind === 'income'),
  ).length
  const unpaid = cards.flatMap((card) =>
    invoicesOf(card, transactions, today).filter(
      ({ dueOn, remainingCents }) =>
        remainingCents > 0 && inMonth(dueOn, financialMonth),
    ),
  )
  return [
    ...(today <= end ? [{ endsOn: end, type: 'not_ended' } as const] : []),
    ...(expected ? [{ count: expected, type: 'expected' } as const] : []),
    ...(uncategorized
      ? [{ count: uncategorized, type: 'uncategorized' } as const]
      : []),
    ...unpaid.map(
      ({ cardId, month }) =>
        ({ cardId, month, type: 'unpaid_invoice' }) as const,
    ),
  ]
}

/** What came in and what was spent in the month, settled only. */
export function monthSummary(
  transactions: readonly Transaction[],
  month: FinancialMonth,
): MonthSummary {
  const totalOf = (kind: 'expense' | 'income'): Cents =>
    transactions
      .filter(
        (transaction) =>
          transaction.kind === kind &&
          transaction.status === 'settled' &&
          inMonth(transaction.date, month),
      )
      .reduce((total, { amountCents }) => total + amountCents, 0)
  const expenseCents = totalOf('expense')
  const incomeCents = totalOf('income')
  return { expenseCents, incomeCents, surplusCents: incomeCents - expenseCents }
}
