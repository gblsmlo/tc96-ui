import { queryOptions } from '@tanstack/react-query'
import type {
  Account,
  Card,
  Category,
  Cents,
  Day,
  Invoice,
  Month,
  Tag,
  Transaction,
} from '../domain/types.ts'
import { request, send } from './http.ts'

export type CardDetails = Pick<
  Card,
  | 'brand'
  | 'closingDay'
  | 'dueDay'
  | 'lastFour'
  | 'limitCents'
  | 'name'
  | 'payingAccountId'
>

export interface CardOverview {
  availableCents: Cents
  card: Card
  /** The open invoice. */
  current: Invoice
  /** Closed with something left to pay, oldest first. */
  unpaid: Invoice[]
}

export interface CardList {
  /** The accounts that may pay an invoice. */
  accounts: Account[]
  cards: CardOverview[]
}

export interface CardStatement {
  accounts: Account[]
  availableCents: Cents
  card: Card
  categories: Category[]
  invoices: Invoice[]
  tags: Tag[]
}

export interface InvoicePayment {
  accountId: string
  amountCents: Cents
  date: Day
}

const pathOf = (workspaceId: string) =>
  `/api/workspaces/${workspaceId}/cards` as const

export const cardsQuery = (workspaceId: string) =>
  queryOptions({
    queryFn: ({ signal }) => request<CardList>(pathOf(workspaceId), { signal }),
    queryKey: [workspaceId, 'cards'],
  })

export const cardQuery = (workspaceId: string, cardId: string) =>
  queryOptions({
    queryFn: ({ signal }) =>
      request<CardStatement>(`${pathOf(workspaceId)}/${cardId}`, { signal }),
    queryKey: [workspaceId, 'cards', cardId],
  })

export const createCard = (workspaceId: string, details: CardDetails) =>
  send<Card>('POST', pathOf(workspaceId), details)

export const updateCard = (
  workspaceId: string,
  cardId: string,
  change: Partial<CardDetails> & { archived?: boolean },
) => send<Card>('PATCH', `${pathOf(workspaceId)}/${cardId}`, change)

export const payInvoice = (
  workspaceId: string,
  cardId: string,
  month: Month,
  payment: InvoicePayment,
) =>
  send<Transaction>(
    'POST',
    `${pathOf(workspaceId)}/${cardId}/invoices/${month}/payments`,
    payment,
  )
