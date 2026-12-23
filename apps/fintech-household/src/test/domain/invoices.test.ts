import { expect, test } from 'vitest'
import { transactionsOf } from '../../domain/entries.ts'
import {
  availableLimitOf,
  currentInvoiceOf,
  invoiceDatesOf,
  invoiceMonthOf,
  invoicesOf,
  unpaidInvoicesOf,
} from '../../domain/invoices.ts'
import type { Day, Transaction } from '../../domain/types.ts'
import { card, newEntry, payment, purchase } from './fixtures.ts'

const today = '2026-12-11'

const december = (transactions: Transaction[], day: Day = today) => {
  const invoice = invoicesOf(card(), transactions, day).find(
    ({ month }) => month === '2026-12',
  )
  if (!invoice) throw new Error('no invoice of December')
  return invoice
}

test('AC-6: a purchase on the closing day goes to the next invoice', () => {
  const closing = { closingDay: 10 }
  expect(invoiceMonthOf('2026-12-09', closing)).toBe('2026-12')
  expect(invoiceMonthOf('2026-12-10', closing)).toBe('2027-01')
  expect(invoiceMonthOf('2026-12-31', closing)).toBe('2027-01')
})

test('AC-6: a due day on a weekend moves to Monday', () => {
  expect(invoiceDatesOf('2026-12', { closingDay: 5, dueDay: 12 })).toEqual({
    closesOn: '2026-12-05',
    dueOn: '2026-12-14',
    periodStart: '2026-11-05',
  })
  expect(invoiceDatesOf('2026-12', { closingDay: 6, dueDay: 13 }).dueOn).toBe(
    '2026-12-14',
  )
})

test('AC-6: a due day not after the closing day is in the next month', () => {
  expect(invoiceDatesOf('2026-12', { closingDay: 28, dueDay: 5 }).dueOn).toBe(
    '2027-01-05',
  )
  expect(invoiceDatesOf('2026-12', { closingDay: 10, dueDay: 10 }).dueOn).toBe(
    '2027-01-11',
  )
})

test('the invoice holds the purchases from the closing day to the day before the next', () => {
  const inside = [
    purchase({ date: '2026-11-10' }),
    purchase({ date: '2026-12-09' }),
  ]
  const outside = [
    purchase({ date: '2026-11-09' }),
    purchase({ date: '2026-12-10' }),
    purchase({ cardId: 'other', date: '2026-12-01' }),
  ]
  expect(december([...inside, ...outside])).toMatchObject({
    purchases: inside,
    totalCents: 20_000,
  })
})

test('AC-7: with no payment it is future, then open, then closed, then overdue', () => {
  const bought = [purchase({ date: '2026-11-20' })]
  const statusOn = (day: Day) => december(bought, day).status
  expect(statusOn('2026-11-09')).toBe('future')
  expect(statusOn('2026-11-10')).toBe('open')
  expect(statusOn('2026-12-09')).toBe('open')
  expect(statusOn('2026-12-10')).toBe('closed')
  expect(statusOn('2026-12-17')).toBe('closed')
  expect(statusOn('2026-12-18')).toBe('overdue')
})

test('AC-7: a part paid leaves the rest due, and it is overdue after the due day', () => {
  const some = [
    purchase({ date: '2026-11-20' }),
    payment({ amountCents: 4000, date: '2026-12-10' }),
  ]
  expect(december(some)).toMatchObject({
    paidCents: 4000,
    remainingCents: 6000,
    status: 'partial',
  })
  expect(december(some, '2026-12-18')).toMatchObject({
    remainingCents: 6000,
    status: 'overdue',
  })
})

test('AC-7: paid in full it is paid, and paying too much leaves nothing negative', () => {
  const bought = purchase({ date: '2026-11-20' })
  expect(december([bought, payment()])).toMatchObject({
    remainingCents: 0,
    status: 'paid',
  })
  expect(
    december([bought, payment({ amountCents: 15_000 })]).remainingCents,
  ).toBe(0)
})

test('AC-7: an early payment does not close an open invoice', () => {
  const early = [purchase({ date: '2026-11-20' }), payment()]
  expect(december(early, '2026-12-01')).toMatchObject({
    remainingCents: 0,
    status: 'open',
  })
  const more = [...early, purchase({ date: '2026-12-02' })]
  expect(december(more, '2026-12-03')).toMatchObject({
    remainingCents: 10_000,
    status: 'open',
  })
})

test('a payment that is still expected pays nothing', () => {
  expect(
    december([
      purchase({ date: '2026-11-20' }),
      payment({ status: 'expected' }),
    ]),
  ).toMatchObject({ paidCents: 0, payments: [], status: 'closed' })
})

test('a card with no purchase has only its open invoice', () => {
  const invoices = invoicesOf(card(), [], today)
  expect(invoices.map(({ month, status }) => [month, status])).toEqual([
    ['2027-01', 'open'],
  ])
  expect(currentInvoiceOf(invoices).month).toBe('2027-01')
})

test('no month is missing between the first and the last invoice, across the year', () => {
  const invoices = invoicesOf(
    card(),
    [purchase({ date: '2026-10-20' }), purchase({ date: '2027-02-15' })],
    today,
  )
  expect(invoices.map(({ month, status }) => [month, status])).toEqual([
    ['2026-11', 'overdue'],
    ['2026-12', 'paid'],
    ['2027-01', 'open'],
    ['2027-02', 'future'],
    ['2027-03', 'future'],
  ])
  expect(unpaidInvoicesOf(invoices).map(({ month }) => month)).toEqual([
    '2026-11',
  ])
})

test('AC-9: the limit gives up every unpaid installment, and a payment gives it back', () => {
  const installments = transactionsOf(
    newEntry({
      accountId: null,
      amountCents: 100_000,
      cardId: 'card',
      date: '2026-11-20',
      repeat: { count: 3, type: 'installments' },
    }),
    { entryId: 'tv', idOf: String, workspaceId: 'home' },
  )
  const limitWith = (transactions: Transaction[]) =>
    availableLimitOf(card(), invoicesOf(card(), transactions, today))
  expect(limitWith([])).toBe(500_000)
  expect(limitWith(installments)).toBe(400_000)
  expect(limitWith([...installments, payment({ amountCents: 33_334 })])).toBe(
    433_334,
  )
})
