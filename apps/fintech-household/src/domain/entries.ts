import { sameDayNextMonth } from './days.ts'
import type { Cents, EntryRepeat, NewEntry, Transaction } from './types.ts'

const amountsOf = (amountCents: Cents, repeat: EntryRepeat): Cents[] => {
  if (repeat.type === 'once') return [amountCents]
  if (repeat.type === 'monthly')
    return Array.from({ length: repeat.count }, () => amountCents)
  const each = Math.floor(amountCents / repeat.count)
  const first = amountCents - each * (repeat.count - 1)
  return Array.from({ length: repeat.count }, (_, index) =>
    index === 0 ? first : each,
  )
}

interface EntryContext {
  entryId: string
  /** The id of the transaction at this position, from 1. */
  idOf: (number: number) => string
  workspaceId: string
}

/** The transactions of an entry, the first one on its date and each other a month later. */
export function transactionsOf(
  { amountCents, repeat, status, ...entry }: NewEntry,
  { entryId, idOf, workspaceId }: EntryContext,
): Transaction[] {
  const statusAt = (index: number) => {
    if (entry.cardId) return 'settled'
    return index === 0 ? status : 'expected'
  }
  return amountsOf(amountCents, repeat).map((amount, index, { length }) => ({
    ...entry,
    amountCents: amount,
    counterpartAccountId: null,
    date: sameDayNextMonth(entry.date, index),
    entryId,
    id: idOf(index + 1),
    installment:
      repeat.type === 'installments' && length > 1
        ? { count: length, number: index + 1 }
        : null,
    invoiceMonth: null,
    recurring: repeat.type === 'monthly',
    status: statusAt(index),
    workspaceId,
  }))
}
