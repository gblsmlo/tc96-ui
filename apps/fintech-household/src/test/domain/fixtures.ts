import { financialMonth } from '../../domain/months.ts'
import type { Card, NewEntry, Transaction } from '../../domain/types.ts'

export const december = financialMonth('2026-12', 1)

export const transaction = (
  values: Partial<Transaction> = {},
): Transaction => ({
  accountId: 'checking',
  amountCents: 10_000,
  cardId: null,
  categoryId: 'food',
  counterpartAccountId: null,
  date: '2026-12-10',
  entryId: 'entry',
  id: crypto.randomUUID(),
  installment: null,
  invoiceMonth: null,
  kind: 'expense',
  notes: '',
  paidById: null,
  recurring: false,
  status: 'settled',
  tagIds: [],
  title: 'Movimento',
  workspaceId: 'home',
  ...values,
})

export const purchase = (values: Partial<Transaction> = {}): Transaction =>
  transaction({ accountId: null, cardId: 'card', ...values })

export const payment = (values: Partial<Transaction> = {}): Transaction =>
  transaction({
    cardId: 'card',
    categoryId: null,
    invoiceMonth: '2026-12',
    kind: 'invoice_payment',
    ...values,
  })

export const card = (values: Partial<Card> = {}): Card => ({
  archived: false,
  brand: 'Visa',
  closingDay: 10,
  dueDay: 17,
  id: 'card',
  lastFour: '0001',
  limitCents: 500_000,
  name: 'Cartão',
  payingAccountId: 'checking',
  workspaceId: 'home',
  ...values,
})

export const newEntry = (values: Partial<NewEntry> = {}): NewEntry => ({
  accountId: 'checking',
  amountCents: 10_000,
  cardId: null,
  categoryId: 'food',
  date: '2026-12-10',
  kind: 'expense',
  notes: '',
  paidById: null,
  repeat: { type: 'once' },
  status: 'settled',
  tagIds: [],
  title: 'Compra',
  ...values,
})
