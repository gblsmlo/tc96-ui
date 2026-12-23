import {
  addMonths,
  dayNumberOf,
  dayOfMonth,
  mondayAfterWeekend,
  monthOf,
  monthsBetween,
} from './days.ts'
import type {
  Card,
  Cents,
  Day,
  Invoice,
  InvoiceStatus,
  Month,
  Transaction,
} from './types.ts'

type CardDates = Pick<Card, 'closingDay' | 'dueDay'>

const sumOf = (transactions: readonly Transaction[]): Cents =>
  transactions.reduce((total, { amountCents }) => total + amountCents, 0)

/** The month of the invoice a purchase of `day` enters. */
export const invoiceMonthOf = (
  day: Day,
  { closingDay }: Pick<Card, 'closingDay'>,
): Month => addMonths(monthOf(day), dayNumberOf(day) < closingDay ? 0 : 1)

/** The dates of an invoice, from the days of its card. */
export const invoiceDatesOf = (
  month: Month,
  { closingDay, dueDay }: CardDates,
): Pick<Invoice, 'closesOn' | 'dueOn' | 'periodStart'> => ({
  closesOn: dayOfMonth(month, closingDay),
  dueOn: mondayAfterWeekend(
    dayOfMonth(addMonths(month, dueDay > closingDay ? 0 : 1), dueDay),
  ),
  periodStart: dayOfMonth(addMonths(month, -1), closingDay),
})

const statusOf = (
  invoice: Omit<Invoice, 'status'>,
  today: Day,
): InvoiceStatus => {
  if (today < invoice.periodStart) return 'future'
  if (today < invoice.closesOn) return 'open'
  if (invoice.remainingCents === 0) return 'paid'
  if (today > invoice.dueOn) return 'overdue'
  return invoice.paidCents > 0 ? 'partial' : 'closed'
}

/**
 * Every invoice of the card, oldest first and with no month missing, from the
 * first purchase to the last installment. The open one is always there.
 */
export function invoicesOf(
  card: Card,
  transactions: readonly Transaction[],
  today: Day,
): Invoice[] {
  const ofCard = transactions.filter(({ cardId }) => cardId === card.id)
  const purchases = ofCard.filter(({ kind }) => kind === 'expense')
  const payments = ofCard.filter(
    ({ kind, status }) => kind === 'invoice_payment' && status === 'settled',
  )
  const months = [
    invoiceMonthOf(today, card),
    ...purchases.map(({ date }) => invoiceMonthOf(date, card)),
    ...payments.flatMap(({ invoiceMonth }) => invoiceMonth ?? []),
  ].sort()
  const first = months[0] as Month
  const last = months.at(-1) as Month

  return Array.from({ length: monthsBetween(first, last) + 1 }, (_, index) => {
    const month = addMonths(first, index)
    const bought = purchases.filter(
      ({ date }) => invoiceMonthOf(date, card) === month,
    )
    const paid = payments.filter(({ invoiceMonth }) => invoiceMonth === month)
    const totalCents = sumOf(bought)
    const paidCents = sumOf(paid)
    const invoice = {
      ...invoiceDatesOf(month, card),
      cardId: card.id,
      month,
      paidCents,
      payments: paid,
      purchases: bought,
      remainingCents: Math.max(0, totalCents - paidCents),
      totalCents,
    }
    return { ...invoice, status: statusOf(invoice, today) }
  })
}

/** The open invoice, the one that receives a purchase made today. */
export function currentInvoiceOf(invoices: readonly Invoice[]): Invoice {
  const open = invoices.find(({ status }) => status === 'open')
  if (!open) throw new Error('invoicesOf always has an open invoice')
  return open
}

/** The invoices that are closed and still have something to pay, oldest first. */
export const unpaidInvoicesOf = (invoices: readonly Invoice[]): Invoice[] =>
  invoices.filter(({ status }) =>
    ['closed', 'overdue', 'partial'].includes(status),
  )

export const availableLimitOf = (
  { limitCents }: Pick<Card, 'limitCents'>,
  invoices: readonly Invoice[],
): Cents =>
  invoices.reduce(
    (left, { remainingCents }) => left - remainingCents,
    limitCents,
  )
