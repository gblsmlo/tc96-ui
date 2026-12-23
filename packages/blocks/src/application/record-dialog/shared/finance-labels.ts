import type { RecordPropertyDisplayLabels } from '@tc96/patterns/properties/composition/record-property-value/record-property-value'
import { defaultPropertyLabels } from '@tc96/patterns/properties/core'
import type { RecordDialogTexts } from '@tc96/patterns/record-dialog/core'
import {
  type AccountType,
  accountRoleLabels,
  accountTypeLabels,
  emptyValueLabels,
  propertyLabels,
  stateLabels,
} from '@tc96/primitives/lib/vocabulary'
import type {
  FinanceRecordDialogAdjustmentReason,
  FinanceRecordDialogFeeType,
  FinanceRecordDialogPaymentStatusChoice,
  FinanceRecordDialogStatementDirection,
} from './finance-types'

export const financeRecordDialogFieldLabels = {
  alvaraNumber: 'Court payout number',
  date: 'Date',
  destinationAccount: accountRoleLabels.destination(propertyLabels.account),
  entry: 'Entry',
  firstDue: '1st due date',
  installments: 'Installments',
  lastFour: 'Card ending',
  originAccount: accountRoleLabels.origin(propertyLabels.account),
  paidOn: 'Paid on',
  reason: 'Reason',
  receipts: 'Receipts',
  receivedOn: 'Received on',
  reimbursable: 'Reimbursable by the client',
  sucumbencia: 'Award of legal fees',
  sucumbenciaPayer: 'Payer of the award',
  transferOn: 'Payout on',
} as const

export const financeRecordDialogPlaceholders = {
  lastFour: 'Enter last digits',
  number: 'Add number',
  client: 'Enter client',
} as const

export const financeRecordDialogChoose = (label: string) =>
  emptyValueLabels.placeholder(label)

export const financeRecordDialogInstallmentLabel = (count: number) =>
  count === 1 ? 'In full' : `${count}x`

export const financeRecordDialogFeeTypeLabels: Record<
  FinanceRecordDialogFeeType,
  string
> = {
  contractual: 'Contractual',
  success: 'Success fee',
  sucumbencia: 'Award of legal fees',
}

export const financeRecordDialogDirectionLabels: Record<
  FinanceRecordDialogStatementDirection,
  string
> = { in: 'Inflow', out: 'Outflow' }

export const financeRecordDialogAdjustmentReasonLabels: Record<
  FinanceRecordDialogAdjustmentReason,
  string
> = {
  bank_fee: 'Bank fee',
  correction: 'Entry correction',
  interest: 'Interest and earnings',
  other: 'Other',
  reversal: 'Refund',
}

export const financeRecordDialogPaymentStatusLabels: Record<
  FinanceRecordDialogPaymentStatusChoice,
  string
> = { pending: stateLabels.pending, settled: stateLabels.paid }

export const financeRecordDialogSteps = {
  adjustment: 'Adjustment',
  alvara: 'Court payout',
  classification: 'Classification',
  division: 'Court payout split',
  links: 'Links',
  method: 'Client and payment method',
  payment: 'Payment',
  sucumbencia: 'Award of legal fees',
  values: 'Amounts',
} as const

export const financeRecordDialogCommonTexts = {
  cancel: 'Cancel',
  close: 'Close',
  emptyValue: 'No {property}',
  issues: {
    future: 'The date cannot be in the future.',
    invalid: 'Invalid amount.',
    pattern: 'Enter exactly 4 digits.',
    range: 'The amount must be greater than zero.',
    required: 'Fill in this field.',
  },
  next: 'Next',
  previous: 'Back',
  saveFailed: 'Could not save.',
  stepCount: '{current} of {total}',
} as const satisfies Partial<RecordDialogTexts>

export const financeRecordDialogMessages = {
  amount: 'Enter the transfer amount.',
  anchor: 'Link a contract, or a case or lawsuit.',
  reimbursableLocked: 'Link a contract to the case to reimburse.',
  sameAccount: 'Choose different accounts.',
} as const

export const financeRecordDialogEditTexts = {
  adjustment: {
    submit: 'Save',
    submitting: 'Saving…',
    title: 'Edit adjustment',
  },
  caseExpense: {
    submit: 'Save',
    submitting: 'Saving…',
    title: 'Edit expense',
  },
  clientReceived: {
    submit: 'Save',
    submitting: 'Saving…',
    title: 'Edit client money received',
  },
  clientTransfer: {
    submit: 'Save',
    submitting: 'Saving…',
    title: 'Edit payout to client',
  },
  entry: {
    submit: 'Save',
    submitting: 'Saving…',
    title: 'Edit entry',
  },
  payment: {
    submit: 'Save',
    submitting: 'Saving…',
    title: 'Edit payment',
  },
  transfer: {
    submit: 'Save',
    submitting: 'Saving…',
    title: 'Edit transfer',
  },
} as const satisfies Record<string, Partial<RecordDialogTexts>>

export const financeRecordDialogDivisionLabels = {
  dueOn: 'Payout due date',
  heading: 'Court payout split',
  loading: 'Calculating the split…',
  noReimbursement: 'No reimbursement',
  reimbursement: 'Expense reimbursement',
  remainder: 'Payout to client',
  successFee: 'Success fee',
  sucumbencia: 'Award of legal fees',
} as const

export const financeRecordDialogDisplayLabels = {
  date: defaultPropertyLabels.date,
  files: {
    ...defaultPropertyLabels.files,
    add: 'Attach receipt',
  },
  people: defaultPropertyLabels.people,
  select: defaultPropertyLabels.select,
  tags: defaultPropertyLabels.tags,
  text: defaultPropertyLabels.text,
} satisfies RecordPropertyDisplayLabels

export function resolveFinanceRecordDialogDisplayLabels(
  labels?: RecordPropertyDisplayLabels,
): RecordPropertyDisplayLabels {
  const base = financeRecordDialogDisplayLabels
  return {
    date: { ...base.date, ...labels?.date },
    files: { ...base.files, ...labels?.files },
    people: { ...base.people, ...labels?.people },
    schedule: labels?.schedule,
    select: { ...base.select, ...labels?.select },
    tags: { ...base.tags, ...labels?.tags },
    text: { ...base.text, ...labels?.text },
  }
}

export interface FinanceRecordDialogLabels {
  /** Type of an account, shown after its name. */
  accountTypes: Record<AccountType, string>
  /** Message of a lawtech income with no contract and no case. */
  anchor: string
  /** Texts of the court payout split. */
  division: Record<keyof typeof financeRecordDialogDivisionLabels, string>
  /** Fee types offered on a saved success fee. */
  feeTypes: Record<FinanceRecordDialogFeeType, string>
  /** Hint of a reimbursement locked by a case with no contract. */
  reimbursableLocked: string
  /** Message of a transfer to the same account. */
  sameAccount: string
}

export type FinanceRecordDialogLabelsInput = Partial<
  Omit<FinanceRecordDialogLabels, 'accountTypes' | 'division' | 'feeTypes'>
> & {
  accountTypes?: Partial<FinanceRecordDialogLabels['accountTypes']>
  division?: Partial<FinanceRecordDialogLabels['division']>
  feeTypes?: Partial<FinanceRecordDialogLabels['feeTypes']>
}

export const resolveFinanceRecordDialogLabels = (
  labels?: FinanceRecordDialogLabelsInput,
): FinanceRecordDialogLabels => ({
  anchor: labels?.anchor ?? financeRecordDialogMessages.anchor,
  reimbursableLocked:
    labels?.reimbursableLocked ??
    financeRecordDialogMessages.reimbursableLocked,
  sameAccount: labels?.sameAccount ?? financeRecordDialogMessages.sameAccount,
  accountTypes: { ...accountTypeLabels, ...labels?.accountTypes },
  division: { ...financeRecordDialogDivisionLabels, ...labels?.division },
  feeTypes: { ...financeRecordDialogFeeTypeLabels, ...labels?.feeTypes },
})
