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
  account: 'Account',
  amount: 'Amount',
  balance: 'Balance',
  case: 'Case or lawsuit',
  category: 'Category',
  charge: 'Charge',
  client: 'Client',
  counterpartAccount: 'Counterpart account',
  date: 'Date',
  due: 'Payment due',
  entryKind: 'Entry type',
  feeType: 'Fee type',
  id: 'ID',
  method: 'Payment method',
  noAccount: 'No account',
  noCategory: 'No category',
  noCharge: 'No charge',
  owner: 'Owner',
  status: 'Status',
  type: 'Type',
  unassigned: 'No owner',
} as const

export const financeStateLabels = {
  canceled: 'Canceled',
  failed: 'Failed',
  open: 'Open',
  overdue: 'Overdue',
  paid: 'Paid',
  paused: 'Paused',
  pending: 'Pending',
  refunded: 'Refunded',
  renegotiated: 'Renegotiated',
} as const

export const financeAccountTypeLabels = {
  bank: 'Bank',
  cash: 'Cash',
  credit_card: 'Credit card',
  other: 'Other',
} as const satisfies Record<FinanceAccountType, string>

export const financePaymentMethodLabels = {
  boleto: 'Boleto',
  card: 'Card',
  pix: 'Pix',
} as const satisfies Record<FinancePaymentMethod, string>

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

/** The property labels and the priority labels of the wishlist (`finance-13`), repeated from the vocabulary. */
export const financeWishTerms = {
  priorities: {
    urgent: 'Urgent',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    none: 'No priority',
  },
  priority: 'Priority',
  stage: 'Stage',
} as const

/** The states of a card invoice (`finance-8`, `finance-9`). Open, closed, paid and overdue repeat the vocabulary; an invoice not yet open and one paid in part have no word there. */
export const financeInvoiceStateLabels = {
  closed: 'Closed',
  future: 'Upcoming',
  open: financeStateLabels.open,
  overdue: financeStateLabels.overdue,
  paid: financeStateLabels.paid,
  partial: 'Partly paid',
} as const satisfies Record<FinanceInvoiceState, string>
