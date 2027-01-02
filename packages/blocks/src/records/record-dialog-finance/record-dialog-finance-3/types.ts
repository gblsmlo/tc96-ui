import type {
  RecordDialogDefinition,
  RecordDialogValue,
} from '@tc96/patterns/records/record-dialog/core'
import type { FinanceAlvaraRecordDialogSchema } from '../../shared/record-dialog/finance-alvaras-schema-ui'
import type {
  FinanceRecordDialogAccount,
  FinanceRecordDialogAlvaraDivision,
  FinanceRecordDialogAlvaraPreviewInput,
  FinanceRecordDialogBaseProps,
} from '../../shared/record-dialog/finance-types'

export type RecordDialogFinance3Props<
  S extends RecordDialogDefinition = FinanceAlvaraRecordDialogSchema,
> = Omit<
  FinanceRecordDialogBaseProps<S>,
  'children' | 'onCreate' | 'submitDisabled' | 'values'
> & {
  /** Accounts with their type; a credit card is never offered, and the default account starts selected. */
  accounts: readonly FinanceRecordDialogAccount[]
  /** The division the app computed for the last preview request; echoing the input in `forInput` keeps Confirm split locked while the shown division belongs to other values. */
  division?: FinanceRecordDialogAlvaraDivision
  /** Message shown in the division while the app could not compute it; Confirm split stays locked. */
  divisionError?: string
  /** Shows the division as loading and keeps Confirm split locked. */
  divisionLoading?: boolean
  /** The lawsuit the court payout belongs to; its title is the ancestor of the dialog title. */
  lawsuit: { id: string; title: string }
  /** Called with the values and the division as the user left it, its `reimbursements` holding only the chosen one, when the user confirms a division that matches the values; a rejection shows its message in the dialog. */
  onCreate: (
    values: RecordDialogValue<S>,
    division: FinanceRecordDialogAlvaraDivision,
  ) => void | Promise<void>
  /** Called with the amounts and the chosen reimbursement once Amount and Received on are filled and the user stops changing them; the app answers through `division`, with `reimbursements` listing every expense it offers and Payout to client net of the chosen one. */
  onPreview: (input: FinanceRecordDialogAlvaraPreviewInput) => void
  /** Delay in milliseconds before `onPreview` is called after the last change. Defaults to 250. */
  previewDelayMs?: number
}

export type RecordDialogFinance3Values<
  S extends RecordDialogDefinition = FinanceAlvaraRecordDialogSchema,
> = RecordDialogValue<S>
