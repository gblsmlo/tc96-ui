import { queryOptions } from '@tanstack/react-query'
import { formatDay, formatMonth } from '../domain/format.ts'
import type {
  Account,
  Card,
  Cents,
  Closing,
  ClosingIssue,
  FinancialMonth,
  Goal,
  Month,
  MonthSummary,
  Settlement,
} from '../domain/types.ts'
import { request, send } from './http.ts'

export interface ClosingList {
  /** Newest first. */
  closed: Closing[]
  /** The oldest month that ended and is not closed, else the current one. */
  defaultMonth: Month
  hasTransactions: boolean
}

export interface CategorySpending {
  actualCents: Cents
  categoryId: string
  name: string
  /** Null when the category has no budget line in the month. */
  plannedCents: Cents | null
}

export interface ClosingDetail {
  accounts: Account[]
  cards: Card[]
  categories: CategorySpending[]
  closing: Closing | null
  financialMonth: FinancialMonth
  goals: { goal: Goal; reached: boolean }[]
  issues: ClosingIssue[]
  /** True only for the latest closed month. */
  isLatestClosed: boolean
  /** The oldest month before this one that is still open. */
  openBefore: Month | null
  /** Only for the home. */
  settlement: Settlement | null
  summary: MonthSummary
}

export type CloseMonth =
  | { destination: { type: 'keep' } }
  | { accountId: string; destination: { goalId: string; type: 'goal' } }

const pathOf = (workspaceId: string) =>
  `/api/workspaces/${workspaceId}/closings` as const

export const closingsQuery = (workspaceId: string) =>
  queryOptions({
    queryFn: ({ signal }) =>
      request<ClosingList>(pathOf(workspaceId), { signal }),
    queryKey: [workspaceId, 'closings'],
  })

export const closingQuery = (workspaceId: string, month: Month) =>
  queryOptions({
    queryFn: ({ signal }) =>
      request<ClosingDetail>(`${pathOf(workspaceId)}/${month}`, { signal }),
    queryKey: [workspaceId, 'closings', month],
  })

export const closeMonth = (
  workspaceId: string,
  month: Month,
  body: CloseMonth,
) => send<Closing>('POST', `${pathOf(workspaceId)}/${month}`, body)

export const reopenMonth = (workspaceId: string, month: Month) =>
  send<null>('DELETE', `${pathOf(workspaceId)}/${month}`)

export const monthName = (month: Month): string =>
  formatMonth(month).toLowerCase()

const transactionsWord = (count: number) =>
  count === 1 ? '1 transação' : `${count} transações`

/** What is still missing, in words. */
export function describeIssue(
  issue: ClosingIssue,
  cards: readonly Card[],
): string {
  switch (issue.type) {
    case 'expected':
      return `${transactionsWord(issue.count)} ainda ${issue.count === 1 ? 'prevista' : 'previstas'}`
    case 'uncategorized':
      return `${transactionsWord(issue.count)} sem categoria`
    case 'unpaid_invoice': {
      const card = cards.find(({ id }) => id === issue.cardId)
      return `Fatura de ${monthName(issue.month)} do ${card?.name ?? 'cartão'} em aberto`
    }
    case 'not_ended':
      return `O mês termina em ${formatDay(issue.endsOn)}`
  }
}
