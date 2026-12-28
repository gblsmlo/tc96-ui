/** Where the invoice of a credit card stands. The consumer derives it from the dates and the payments of the invoice; a block shows it and never offers it. */
export type FinanceInvoiceState =
  'closed' | 'future' | 'open' | 'overdue' | 'paid' | 'partial'

/** The states of an invoice in the order of its life: before it takes purchases, while it does, once its total is fixed, then how it was paid. */
export const financeInvoiceStates: readonly FinanceInvoiceState[] = [
  'future',
  'open',
  'closed',
  'partial',
  'paid',
  'overdue',
]
