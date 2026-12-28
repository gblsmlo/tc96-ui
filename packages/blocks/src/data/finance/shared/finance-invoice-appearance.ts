import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { FinanceInvoiceState } from './finance-invoices'

/** The icon and the tone of each state of a card invoice: a closed one waits for its payment, so it reads as the one to act on. */
export const financeInvoiceStateAppearance =
  defineStatusAppearance<FinanceInvoiceState>({
    closed: 'in-review',
    future: 'backlog',
    open: 'open',
    overdue: 'overdue',
    paid: 'paid',
    partial: 'in-progress',
  })
