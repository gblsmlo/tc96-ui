import { queryOptions } from '@tanstack/react-query'
import type { StatementLine } from '../domain/balances.ts'
import type {
  Account,
  Card,
  Category,
  Cents,
  FinancialMonth,
  Month,
} from '../domain/types.ts'
import { request, send } from './http.ts'

export type AccountDetails = Pick<
  Account,
  'institution' | 'name' | 'openingBalanceCents' | 'type'
>

export interface AccountOverview {
  account: Account
  balanceCents: Cents
  expectedBalanceCents: Cents
}

export interface AccountList {
  accounts: AccountOverview[]
  /** The current financial month, the one the expected balances end. */
  month: FinancialMonth
  /** Archived accounts stay out of both totals. */
  totalCents: Cents
  totalExpectedCents: Cents
}

export interface AccountStatement extends AccountOverview {
  /** Every account of the workspace, to name the other side of a transfer. */
  accounts: Account[]
  cards: Card[]
  categories: Category[]
  /** The settled movements dated in `month`, oldest first. */
  lines: StatementLine[]
  month: FinancialMonth
  /** The balance before the first day of `month`. */
  openingCents: Cents
}

const pathOf = (workspaceId: string) =>
  `/api/workspaces/${workspaceId}/accounts` as const

export const accountsQuery = (workspaceId: string) =>
  queryOptions({
    queryFn: ({ signal }) =>
      request<AccountList>(pathOf(workspaceId), { signal }),
    queryKey: [workspaceId, 'accounts'],
  })

export const statementQuery = (
  workspaceId: string,
  accountId: string,
  month: Month,
) =>
  queryOptions({
    queryFn: ({ signal }) =>
      request<AccountStatement>(
        `${pathOf(workspaceId)}/${accountId}/statement?month=${month}`,
        { signal },
      ),
    queryKey: [workspaceId, 'accounts', accountId, 'statement', month],
  })

export const createAccount = (workspaceId: string, details: AccountDetails) =>
  send<Account>('POST', pathOf(workspaceId), details)

export const updateAccount = (
  workspaceId: string,
  accountId: string,
  change: Partial<AccountDetails> & { archived?: boolean },
) => send<Account>('PATCH', `${pathOf(workspaceId)}/${accountId}`, change)
