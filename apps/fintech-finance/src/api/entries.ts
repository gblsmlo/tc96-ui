import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogCategoryOption,
  FinanceRecordDialogPerson,
} from '@tc96/blocks/application/record-dialog/finance/record-dialog-finance-1'
import type {
  FinanceAccount,
  FinanceEntry,
  FinanceEntryView,
  FinancePerson,
} from '@tc96/blocks/data/finance/finance-1'
import type { PropertyOption } from '@tc96/ui/web'
import { request, send } from './http.ts'
import { type ListPage, listParams, type ListState } from './list.ts'

export interface EntryList extends ListPage<FinanceEntry> {
  counts: Record<FinanceEntryView, number>
}

export interface EntryCatalogs {
  accounts: FinanceAccount[]
  dialog: {
    accounts: FinanceRecordDialogAccount[]
    categories: FinanceRecordDialogCategoryOption[]
    clients: PropertyOption[]
    currentUserId: string
    owners: FinanceRecordDialogPerson[]
  }
  owners: FinancePerson[]
}

export type StatementStatus = 'divergent' | 'pending' | 'reconciled'

export interface EntrySummary {
  account: string
  closingBalanceCents: number
  from: string
  inflowCents: number
  inflowChange: number
  openingBalanceCents: number
  outflowCents: number
  outflowChange: number
  previousPeriod: string
  status: StatementStatus
  to: string
}

export type NewEntry = Pick<
  FinanceEntry,
  | 'accountId'
  | 'amountCents'
  | 'categoryId'
  | 'clientId'
  | 'dueOn'
  | 'ownerId'
  | 'title'
>

export const entriesKey = ['entries'] as const

export const entriesQuery = (state: ListState & { view: string | null }) => {
  const query = listParams(state)
  if (state.view) query.set('view', state.view)
  const params = query.toString()
  return queryOptions({
    placeholderData: keepPreviousData,
    queryFn: () => request<EntryList>(`/api/entries?${params}`),
    queryKey: [...entriesKey, 'list', params],
  })
}

export const entrySummaryQuery = queryOptions({
  queryFn: () => request<EntrySummary>('/api/entries/summary'),
  queryKey: [...entriesKey, 'summary'],
})

export const entryCatalogsQuery = queryOptions({
  queryFn: () => request<EntryCatalogs>('/api/entries/catalogs'),
  queryKey: [...entriesKey, 'catalogs'],
  staleTime: Number.POSITIVE_INFINITY,
})

export const createEntry = (entry: NewEntry) =>
  send<FinanceEntry>('POST', '/api/entries', entry)

export const settleEntry = (id: string) =>
  send<FinanceEntry>('PATCH', `/api/entries/${id}`, { situation: 'settled' })
