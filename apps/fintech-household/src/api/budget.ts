import { queryOptions } from '@tanstack/react-query'
import type {
  BudgetLine,
  BudgetProgress,
  CategoryDirection,
  Cents,
  Month,
} from '../domain/types.ts'
import { request, send } from './http.ts'

export interface BudgetCategory {
  direction: CategoryDirection
  id: string
  /** With the parent, as in `Moradia / Aluguel`. */
  name: string
}

export interface BudgetEntry extends BudgetProgress {
  name: string
}

export interface UnplannedSpending {
  actualCents: Cents
  /** Null for the expenses with no category. */
  categoryId: string | null
  name: string
}

export interface BudgetTotals {
  actualExpenseCents: Cents
  actualIncomeCents: Cents
  plannedExpenseCents: Cents
  plannedIncomeCents: Cents
  /** Planned less actual expenses; negative when over. */
  remainingExpenseCents: Cents
}

export interface BudgetView {
  /** The categories with no line in the month. */
  available: BudgetCategory[]
  /** The month before has lines this one does not. */
  canCopy: boolean
  closed: boolean
  /** The worst first. */
  expenses: BudgetEntry[]
  incomes: BudgetEntry[]
  totals: BudgetTotals
  unplanned: UnplannedSpending[]
}

const pathOf = (workspaceId: string, month: Month) =>
  `/api/workspaces/${workspaceId}/budget/${month}` as const

export const budgetQuery = (workspaceId: string, month: Month) =>
  queryOptions({
    queryFn: ({ signal }) =>
      request<BudgetView>(
        `/api/workspaces/${workspaceId}/budget?month=${month}`,
        { signal },
      ),
    queryKey: [workspaceId, 'budget', month],
  })

export const saveBudgetLine = (
  workspaceId: string,
  month: Month,
  categoryId: string,
  plannedCents: Cents,
) =>
  send<BudgetLine>('PUT', `${pathOf(workspaceId, month)}/${categoryId}`, {
    plannedCents,
  })

export const removeBudgetLine = (
  workspaceId: string,
  month: Month,
  categoryId: string,
) => send<null>('DELETE', `${pathOf(workspaceId, month)}/${categoryId}`)

export const copyBudget = (workspaceId: string, month: Month) =>
  send<BudgetLine[]>('POST', `${pathOf(workspaceId, month)}/copy`)
