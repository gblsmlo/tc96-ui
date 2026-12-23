import { queryOptions } from '@tanstack/react-query'
import type {
  Account,
  BudgetStatus,
  Card,
  Cents,
  ClosingIssue,
  Day,
  FinancialMonth,
  Goal,
  GoalProgress,
  Invoice,
  Month,
} from '../domain/types.ts'
import { request } from './http.ts'

export interface OverviewAccount {
  account: Account
  balanceCents: Cents
  expectedBalanceCents: Cents
}

export interface OverviewCard {
  card: Card
  /** The open invoice. */
  current: Invoice
  /** Closed with something left to pay, oldest first. */
  unpaid: Invoice[]
}

export interface OverviewBudgetLine {
  actualCents: Cents
  categoryId: string
  name: string
  plannedCents: Cents
  status: BudgetStatus
}

/** An expected expense or an invoice to pay. */
export interface Due {
  amountCents: Cents
  date: Day
  id: string
  overdue: boolean
  target:
    | { cardId: string; month: Month; type: 'invoice' }
    | { month: Month; type: 'transaction' }
  title: string
}

export interface PendingClosing {
  cards: Card[]
  issues: ClosingIssue[]
  month: Month
  /** The oldest month before it that is still open. */
  openBefore: Month | null
}

export interface Overview {
  accounts: OverviewAccount[]
  balanceCents: Cents
  /** The lines closest to or over the limit, the worst first. */
  budget: OverviewBudgetLine[]
  cards: OverviewCard[]
  dues: Due[]
  expectedBalanceCents: Cents
  /** The day `expectedBalanceCents` refers to. */
  expectedOn: Day
  financialMonth: FinancialMonth
  /** Those not reached yet. */
  goals: { goal: Goal; progress: GoalProgress }[]
  /** The workspace has no account, card or transaction yet. */
  isEmpty: boolean
  openInvoicesCents: Cents
  pendingClosing: PendingClosing | null
  plannedCents: Cents
  spentCents: Cents
  /** What closed invoices still have to be paid, and the first due day. */
  waiting: { amountCents: Cents; dueOn: Day } | null
}

export const overviewQuery = (workspaceId: string, month: Month) =>
  queryOptions({
    queryFn: ({ signal }) =>
      request<Overview>(
        `/api/workspaces/${workspaceId}/overview?month=${month}`,
        { signal },
      ),
    queryKey: [workspaceId, 'overview', month],
  })
