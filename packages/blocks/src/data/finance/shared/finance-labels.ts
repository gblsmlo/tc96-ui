import {
  accountRoleLabels,
  accountTypeLabels,
  emptyValueLabels,
  paymentMethodLabels,
  priorityLabels,
  propertyLabels,
  stateLabels,
  statusLabels,
} from '@tc96/core/vocabulary'
import type { FinanceInvoiceState } from './finance-invoices'
import type {
  FinanceAccountType,
  FinanceChargeStatus,
  FinanceEntryKind,
  FinanceEntryType,
  FinanceFeeType,
  FinancePaymentMethod,
  FinancePaymentStatus,
  FinanceSituation,
  FinanceStatementLineKind,
} from './types'

export const financeTerms = {
  account: propertyLabels.account,
  amount: propertyLabels.amount,
  balance: propertyLabels.balance,
  case: propertyLabels.case,
  category: propertyLabels.category,
  charge: propertyLabels.charge,
  client: propertyLabels.client,
  counterpartAccount: accountRoleLabels.counterpart(propertyLabels.account),
  date: propertyLabels.schedule,
  due: propertyLabels.due,
  entryKind: propertyLabels.entryKind,
  feeType: propertyLabels.feeType,
  id: propertyLabels.id,
  method: propertyLabels.method,
  noAccount: emptyValueLabels.display(propertyLabels.account),
  noCategory: emptyValueLabels.display(propertyLabels.category),
  noCharge: emptyValueLabels.display(propertyLabels.charge),
  owner: propertyLabels.owner,
  status: propertyLabels.status,
  type: propertyLabels.type,
  unassigned: emptyValueLabels.display(propertyLabels.owner),
} as const

export const financeStateLabels = {
  canceled: statusLabels.canceled,
  failed: stateLabels.failed,
  open: stateLabels.open,
  overdue: stateLabels.overdue,
  paid: stateLabels.paid,
  paused: stateLabels.paused,
  pending: stateLabels.pending,
  refunded: stateLabels.refunded,
  renegotiated: stateLabels.renegotiated,
} as const

export const financeAccountTypeLabels: Record<FinanceAccountType, string> =
  accountTypeLabels

export const financePaymentMethodLabels: Record<FinancePaymentMethod, string> =
  paymentMethodLabels

/** Texts every finance definition carries, merged into its `texts`. */
export const financeTexts = {
  accountTypes: financeAccountTypeLabels,
  accountWithType: '{account} ({type})',
  amountIn: 'Inflow of {amount}',
  amountOut: 'Outflow of {amount}',
  export: 'Export',
  noValue: '—',
  transferAccounts: '{from} → {to}',
  viewList: 'Views',
  visibleColumns: 'Visible columns',
}

/** The option labels the finance definitions and cells share. */
export const financeLabels = {
  chargeStatuses: {
    active: 'Active',
    amount_mismatch: 'Divergent amount',
    canceled: financeStateLabels.canceled,
    paid: 'Paid',
    paid_after_cancel: 'Paid after cancellation',
  },
  feeTypes: {
    contractual: 'Contractual',
    success: 'Success',
    sucumbencia: 'Award of legal fees',
  },
  kinds: {
    client_money_in: 'Client money',
    client_money_out: 'Payout to client',
    expense: 'Expense',
    expense_reimbursement: 'Expense reimbursement',
    fee: 'Revenue',
    other_income: 'Revenue',
    transfer: 'Transfer',
  },
  paymentStatuses: {
    failed: financeStateLabels.failed,
    pending: financeStateLabels.pending,
    refunded: financeStateLabels.refunded,
    settled: financeStateLabels.paid,
  },
  situations: {
    canceled: financeStateLabels.canceled,
    open: financeStateLabels.open,
    overdue: financeStateLabels.overdue,
    renegotiated: financeStateLabels.renegotiated,
    settled: financeStateLabels.paid,
  },
  statementKinds: {
    opening: 'Opening balance',
    reversal: 'Refund',
    settlement: 'Payment',
    transfer_in: 'Transfer received',
    transfer_out: 'Transfer sent',
  },
  types: { expense: 'Expense', income: 'Revenue', transfer: 'Transfer' },
} as const satisfies {
  chargeStatuses: Record<FinanceChargeStatus, string>
  feeTypes: Record<FinanceFeeType, string>
  kinds: Record<FinanceEntryKind, string>
  paymentStatuses: Record<FinancePaymentStatus, string>
  situations: Record<FinanceSituation, string>
  statementKinds: Record<FinanceStatementLineKind, string>
  types: Record<FinanceEntryType, string>
}

/** The property labels and the priority labels of the wishlist (`finance-13`). */
export const financeWishTerms = {
  priorities: priorityLabels,
  priority: propertyLabels.priority,
  stage: propertyLabels.stage,
} as const

/** The states of a card invoice (`finance-8`, `finance-9`). An invoice not yet open and one paid in part have no word in the vocabulary. */
export const financeInvoiceStateLabels = {
  closed: stateLabels.closed,
  future: 'Upcoming',
  open: financeStateLabels.open,
  overdue: financeStateLabels.overdue,
  paid: financeStateLabels.paid,
  partial: 'Partly paid',
} as const satisfies Record<FinanceInvoiceState, string>
