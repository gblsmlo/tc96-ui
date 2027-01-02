import type { PersonPropertyOption } from '@tc96/patterns/properties/display/person/person-option-content'
import type {
  RecordDialogDefinition,
  RecordDialogFormProps,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { AccountType } from '@tc96/primitives/lib/vocabulary'
import type { FinanceRecordDialogLabelsInput } from './finance-labels'

export type FinanceRecordDialogPerson = PersonPropertyOption

export interface FinanceRecordDialogOption {
  id: string
  label: string
}

export interface FinanceRecordDialogAccount extends FinanceRecordDialogOption {
  /** A bank or card logo, shown in place of the type icon where a dialog draws account marks (`RecordDialogFinance7`). */
  imageUrl?: string
  isDefault?: boolean
  type?: AccountType
}

export interface FinanceRecordDialogCategoryOption extends FinanceRecordDialogOption {
  direction?: 'expense' | 'income'
}

export type FinanceRecordDialogEntryCategory = 'lawtech' | 'saas'

export type FinanceRecordDialogEntryType = 'expense' | 'income' | 'transfer'

export type FinanceRecordDialogEntryKind =
  | 'client_money_in'
  | 'client_money_out'
  | 'expense'
  | 'expense_reimbursement'
  | 'fee'
  | 'other_income'
  | 'transfer'

export type FinanceRecordDialogFeeType =
  'contractual' | 'success' | 'sucumbencia'

export type FinanceRecordDialogClientMoneyKind = 'received' | 'transfer'

export type FinanceRecordDialogPaymentCategory = 'fintech' | 'saas'

export type FinanceRecordDialogPaymentStatusChoice = 'pending' | 'settled'

export type FinanceRecordDialogStatementDirection = 'in' | 'out'

export type FinanceRecordDialogAdjustmentReason =
  'bank_fee' | 'correction' | 'interest' | 'other' | 'reversal'

export interface FinanceRecordDialogAlvaraPreviewInput {
  accountId: string | null
  amountCents: number
  receivedOn: string
  reimbursementEntryId: string | null
  sucumbenciaCents: number | null
  sucumbenciaPayerId: string | null
}

export interface FinanceRecordDialogAlvaraDivision {
  forInput?: FinanceRecordDialogAlvaraPreviewInput
  reimbursements: readonly {
    amountCents: number
    entryId: string
    label: string
  }[]
  remainder: { amountCents: number; dueOn: string }
  successFee: { amountCents: number; percent: number | null }
  sucumbencia: { amountCents: number; payer: string | null } | null
}

export type FinanceRecordDialogBaseProps<S extends RecordDialogDefinition> =
  Omit<
    RecordDialogFormProps<S>,
    'icons' | 'layout' | 'schema' | 'today' | 'variant'
  > & {
    /** Overrides the texts that are not in the schema: the account and fee types, the messages of the block's rules and the court payout split. */
    labels?: FinanceRecordDialogLabelsInput
    /** The schema with the app's own properties, built with `extendRecordDialog` on the block's schema; defaults to the block's schema. */
    schema?: S
    /** The current calendar day (`2026-12-01`): the date the form starts with, and the last day a past-only date accepts. */
    today: string
    /** The values of the record being edited: passing them turns the create dialog into the edit dialog, with its own title and submit label. */
    values?: Partial<RecordDialogValue<S>>
  }
