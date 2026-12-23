import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type {
  Account,
  Card,
  Category,
  Cents,
  Day,
  Month,
  MonthSummary,
  NewEntry,
  Tag,
  Transaction,
} from '../domain/types.ts'
import { request, send } from './http.ts'
import { type ListPage, listParams, type ListState } from './list.ts'

export type TransactionView = 'all' | 'payable' | 'receivable'

export interface TransactionList extends ListPage<Transaction> {
  counts: Record<TransactionView, number>
  /** Of every settled transaction of the month, whatever the filters keep. */
  summary: MonthSummary
}

export interface TransactionCatalogs {
  accounts: Account[]
  cards: Card[]
  categories: Category[]
  tags: Tag[]
}

export interface NewTransfer {
  accountId: string
  amountCents: Cents
  counterpartAccountId: string
  date: Day
}

export type TransactionChange = Partial<
  Pick<
    Transaction,
    | 'accountId'
    | 'amountCents'
    | 'cardId'
    | 'categoryId'
    | 'counterpartAccountId'
    | 'date'
    | 'notes'
    | 'paidById'
    | 'status'
    | 'tagIds'
    | 'title'
  >
>

/** `next` also removes the later transactions of the same entry. */
export type DeleteScope = 'next' | 'one'

/** The payer value of the filter and of the forms for the joint money. */
export const jointMoney = 'joint'

export type Situation = 'open' | 'overdue' | 'settled'

export const situationOf = (
  { date, status }: Pick<Transaction, 'date' | 'status'>,
  today: Day,
): Situation => {
  if (status === 'settled') return 'settled'
  return date < today ? 'overdue' : 'open'
}

const path = (workspaceId: string) => `/api/workspaces/${workspaceId}`

interface ListRequest {
  month: Month
  search: string
  state: ListState & { view: string | null }
  workspaceId: string
}

export const transactionsQuery = ({
  month,
  search,
  state,
  workspaceId,
}: ListRequest) => {
  const query = listParams(state)
  query.set('month', month)
  if (state.view) query.set('view', state.view)
  if (search) query.set('search', search)
  const params = query.toString()
  return queryOptions({
    placeholderData: keepPreviousData,
    queryFn: ({ signal }) =>
      request<TransactionList>(`${path(workspaceId)}/transactions?${params}`, {
        signal,
      }),
    queryKey: [workspaceId, 'transactions', 'list', params],
  })
}

export const transactionCatalogsQuery = (workspaceId: string) =>
  queryOptions({
    queryFn: ({ signal }) =>
      request<TransactionCatalogs>(
        `${path(workspaceId)}/transactions/catalogs`,
        { signal },
      ),
    queryKey: [workspaceId, 'transactions', 'catalogs'],
  })

export const createEntry = (workspaceId: string, entry: NewEntry) =>
  send<Transaction[]>('POST', `${path(workspaceId)}/entries`, entry)

export const createTransfer = (workspaceId: string, transfer: NewTransfer) =>
  send<Transaction>('POST', `${path(workspaceId)}/transfers`, transfer)

export const changeTransaction = (
  workspaceId: string,
  id: string,
  change: TransactionChange,
) =>
  send<Transaction>('PATCH', `${path(workspaceId)}/transactions/${id}`, change)

export const deleteTransaction = (
  workspaceId: string,
  id: string,
  scope: DeleteScope,
) =>
  send<null>('DELETE', `${path(workspaceId)}/transactions/${id}?scope=${scope}`)
