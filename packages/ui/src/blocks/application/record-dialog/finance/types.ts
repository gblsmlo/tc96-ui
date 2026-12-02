import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'

export type FinanceRecordDialogPerson = PersonPropertyOption

export type FinanceRecordDialogProductCategory = 'fintech' | 'lawtech' | 'saas'

export type FinanceRecordDialogContext =
  | 'alvaras'
  | 'caseExpenses'
  | 'clientMoney'
  | 'entries'
  | 'payments'
  | 'statementAdjustments'

export type FinanceRecordDialogMode = 'create' | 'edit'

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
  | 'contractual'
  | 'success'
  | 'sucumbencia'

export type FinanceRecordDialogCreatableFeeType = 'contractual' | 'sucumbencia'

export type FinanceRecordDialogClientMoneyKind = 'received' | 'transfer'

export type FinanceRecordDialogPaymentMethod = 'boleto' | 'card' | 'pix'

export type FinanceRecordDialogPaymentStatus =
  | 'failed'
  | 'pending'
  | 'refunded'
  | 'settled'

export type FinanceRecordDialogPaymentStatusChoice = 'pending' | 'settled'

export type FinanceRecordDialogStatementLineKind =
  | 'opening'
  | 'reversal'
  | 'settlement'
  | 'transfer_in'
  | 'transfer_out'

export type FinanceRecordDialogStatementDirection = 'in' | 'out'

export type FinanceRecordDialogFormId =
  | 'adjustment'
  | 'alvara'
  | 'caseExpense'
  | 'clientReceived'
  | 'clientTransfer'
  | 'expense'
  | 'income'
  | 'payment'
  | 'transfer'

export type FinanceRecordDialogFieldLabelId =
  | 'accountId'
  | 'alvaraNumber'
  | 'amountCents'
  | 'caseId'
  | 'categoryId'
  | 'client'
  | 'contractId'
  | 'costCenterId'
  | 'day'
  | 'direction'
  | 'dueOn'
  | 'entryId'
  | 'feeType'
  | 'firstDueOn'
  | 'fromAccount'
  | 'installments'
  | 'lastFour'
  | 'method'
  | 'occurredAt'
  | 'occurredOn'
  | 'ownerId'
  | 'paidOn'
  | 'reason'
  | 'receipts'
  | 'receivedOn'
  | 'reimbursable'
  | 'status'
  | 'sucumbenciaCents'
  | 'sucumbenciaPayerId'
  | 'title'
  | 'toAccount'
  | 'transferOn'

export type FinanceRecordDialogIssue =
  | 'digits'
  | 'future'
  | 'installments'
  | 'invalid'
  | 'notPositive'
  | 'range'
  | 'sameAccount'

export interface FinanceRecordDialogOption {
  id: string
  label: string
}

export type FinanceRecordDialogAccountType =
  | 'bank'
  | 'cash'
  | 'credit_card'
  | 'other'

export interface FinanceRecordDialogAccount extends FinanceRecordDialogOption {
  isDefault?: boolean
  type?: FinanceRecordDialogAccountType
}

export interface FinanceRecordDialogCategoryOption
  extends FinanceRecordDialogOption {
  direction?: 'expense' | 'income'
}

export interface FinanceRecordDialogText {
  fallback: string
  label: string
}

export interface FinanceRecordDialogFormText {
  createTitle: string
  editTitle: string
  headline?: FinanceRecordDialogText
  saving: string
  submit: string
  submitEdit: string
  titleAncestor: string
}

export interface FinanceRecordDialogLabels {
  accountTypes: Record<FinanceRecordDialogAccountType, string>
  cancel: string
  dateClear: string
  directions: Record<FinanceRecordDialogStatementDirection, string>
  division: {
    dueOn: string
    heading: string
    loading: string
    reimbursement: string
    remainder: string
    remove: (label: string) => string
    successFee: string
    sucumbencia: string
  }
  failed: string
  feeTypes: Record<FinanceRecordDialogFeeType, string>
  fields: Record<FinanceRecordDialogFieldLabelId, FinanceRecordDialogText>
  files: { add: string; remove: (name: string) => string }
  forms: Record<FinanceRecordDialogFormId, FinanceRecordDialogFormText>
  issues: Record<FinanceRecordDialogIssue, string>
  methods: Record<FinanceRecordDialogPaymentMethod, string>
  reimbursableHint: string
  statuses: Record<FinanceRecordDialogPaymentStatusChoice, string>
}

export interface FinanceRecordDialogEntryValues {
  accountId: string | null
  amountCents: number
  caseId: string | null
  categoryId: string | null
  clientId: string | null
  contractId: string | null
  costCenterId: string | null
  counterpartAccountId: string | null
  dueOn: string
  feeType: FinanceRecordDialogFeeType | null
  installments: number | null
  kind: FinanceRecordDialogEntryKind
  ownerId: string | null
  title: string
}

export interface FinanceRecordDialogCaseExpenseValues {
  accountId: string
  amountCents: number
  caseId: string
  categoryId: string | null
  costCenterId: string | null
  dueOn: string | null
  kind: 'expense'
  receipts: readonly File[]
  reimbursable: boolean
  title: string
}

export interface FinanceRecordDialogAlvaraValues {
  accountId: string | null
  alvaraNumber: string | null
  amountCents: number
  caseId: string
  receivedOn: string
  sucumbenciaCents: number | null
  sucumbenciaPayerId: string | null
}

export interface FinanceRecordDialogClientMoneyValues {
  accountId: string | null
  amountCents: number
  caseId: string | null
  clientId: string
  dueOn: string
  kind: 'client_money_in' | 'client_money_out'
  ownerId: string | null
  title: string
}

export interface FinanceRecordDialogPaymentValues {
  amountCents: number
  client: string
  lastFour: string | null
  method: FinanceRecordDialogPaymentMethod
  occurredAt: string
  status: FinanceRecordDialogPaymentStatusChoice
  title: string
}

export interface FinanceRecordDialogStatementAdjustmentValues {
  accountId: string
  amountCents: number
  category: string | null
  day: string
  entryId: string | null
  kind: 'reversal'
  reason: string
  title: string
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

export interface FinanceRecordDialogAlvaraPreviewInput {
  accountId: string | null
  amountCents: number
  receivedOn: string
  sucumbenciaCents: number | null
  sucumbenciaPayerId: string | null
}

interface FinanceRecordDialogBaseProps {
  className?: string
  currency?: string
  labels?: Partial<FinanceRecordDialogLabels>
  locale?: string
  onOpenChange: (open: boolean) => void
  open: boolean
  timeZone?: string
  today: string
}

interface FinanceRecordDialogEntriesBaseProps
  extends FinanceRecordDialogBaseProps {
  accounts: readonly FinanceRecordDialogAccount[]
  categories: readonly FinanceRecordDialogCategoryOption[]
  clients: readonly FinanceRecordDialogOption[]
  context: 'entries'
  currentUserId?: string
  kind: FinanceRecordDialogEntryType
  onSave: (
    values: FinanceRecordDialogEntryValues,
    meta: { mode: FinanceRecordDialogMode; type: FinanceRecordDialogEntryType },
  ) => void | Promise<void>
  owners: readonly FinanceRecordDialogPerson[]
  values?: Partial<FinanceRecordDialogEntryValues>
}

export interface FinanceRecordDialogLawtechEntriesProps
  extends FinanceRecordDialogEntriesBaseProps {
  /** Cases the user can pick. */
  cases?: readonly FinanceRecordDialogOption[]
  /** The product the dialog serves; it decides the fields and the contexts that exist. */
  category: 'lawtech'
  /** Contracts the user can pick. */
  contracts?: readonly FinanceRecordDialogOption[]
  /** Cost centers the user can pick. */
  costCenters?: readonly FinanceRecordDialogOption[]
}

export interface FinanceRecordDialogSaasEntriesProps
  extends FinanceRecordDialogEntriesBaseProps {
  /** The product the dialog serves; it decides the fields and the contexts that exist. */
  category: 'saas'
}

export type FinanceRecordDialogEntriesProps =
  | FinanceRecordDialogLawtechEntriesProps
  | FinanceRecordDialogSaasEntriesProps

export interface FinanceRecordDialogCaseExpensesProps
  extends FinanceRecordDialogBaseProps {
  /** Accounts the user can pick. */
  accounts: readonly FinanceRecordDialogAccount[]
  /** Whether the user may mark the expense as reimbursable. */
  canReimburse?: boolean
  /** Categories the user can pick. */
  categories: readonly FinanceRecordDialogCategoryOption[]
  /** The product the dialog serves; it decides the fields and the contexts that exist. */
  category: 'lawtech'
  /** The record the dialog creates; the form and its fields follow it. */
  context: 'caseExpenses'
  /** Cost centers the user can pick. */
  costCenters?: readonly FinanceRecordDialogOption[]
  /** Called with the values when the user submits; the app saves them. */
  onSave: (values: FinanceRecordDialogCaseExpenseValues) => void | Promise<void>
  /** The case the expense belongs to. */
  target: FinanceRecordDialogOption
  /** Values that fill the form; passing them turns the create dialog into the edit dialog. */
  values?: Partial<FinanceRecordDialogCaseExpenseValues>
}

export interface FinanceRecordDialogAlvarasProps
  extends FinanceRecordDialogBaseProps {
  /** Accounts the user can pick. */
  accounts: readonly FinanceRecordDialogAccount[]
  /** The product the dialog serves; it decides the fields and the contexts that exist. */
  category: 'lawtech'
  /** The record the dialog creates; the form and its fields follow it. */
  context: 'alvaras'
  /** The division of the alvará that the app computed for the last preview request. */
  division?: FinanceRecordDialogAlvaraDivision
  /** Message shown when the app could not compute the division. */
  divisionError?: string
  /** Whether the app is computing the division. */
  divisionLoading?: boolean
  /** The lawsuit the alvará belongs to. */
  lawsuit: { id: string; title: string }
  /** Called with the amounts when the division preview should be computed; the app answers through `division`. */
  onPreview: (input: FinanceRecordDialogAlvaraPreviewInput) => void
  /** Called with the values when the user submits; the app saves them. */
  onSave: (
    values: FinanceRecordDialogAlvaraValues,
    division: FinanceRecordDialogAlvaraDivision,
  ) => void | Promise<void>
  /** Delay in milliseconds before `onPreview` is called after the user stops typing; defaults to 250. */
  previewDelayMs?: number
  /** Payers the user can pick for the sucumbência. */
  sucumbenciaPayers?: readonly FinanceRecordDialogOption[]
}

export interface FinanceRecordDialogClientMoneyProps
  extends FinanceRecordDialogBaseProps {
  /** Accounts the user can pick. */
  accounts: readonly FinanceRecordDialogAccount[]
  /** Cases the user can pick. */
  cases?: readonly FinanceRecordDialogOption[]
  /** The product the dialog serves; it decides the fields and the contexts that exist. */
  category: 'lawtech'
  /** Clients the user can pick. */
  clients: readonly FinanceRecordDialogOption[]
  /** The record the dialog creates; the form and its fields follow it. */
  context: 'clientMoney'
  /** Id of the signed-in person, preselected as the owner. */
  currentUserId?: string
  /** The kind of record the dialog creates. */
  kind: FinanceRecordDialogClientMoneyKind
  /** Called with the values when the user submits; the app saves them. */
  onSave: (
    values: FinanceRecordDialogClientMoneyValues,
    meta: {
      mode: FinanceRecordDialogMode
      type: FinanceRecordDialogClientMoneyKind
    },
  ) => void | Promise<void>
  /** People who can own the record. */
  owners: readonly FinanceRecordDialogPerson[]
  /** Values that fill the form; passing them turns the create dialog into the edit dialog. */
  values?: Partial<FinanceRecordDialogClientMoneyValues>
}

interface FinanceRecordDialogPaymentsBaseProps
  extends FinanceRecordDialogBaseProps {
  context: 'payments'
  onSave: (
    values: FinanceRecordDialogPaymentValues,
    meta: { mode: FinanceRecordDialogMode },
  ) => void | Promise<void>
  values?: Partial<FinanceRecordDialogPaymentValues>
}

export interface FinanceRecordDialogFintechPaymentsProps
  extends FinanceRecordDialogPaymentsBaseProps {
  /** The product the dialog serves; it decides the fields and the contexts that exist. */
  category: 'fintech'
}

export interface FinanceRecordDialogSaasPaymentsProps
  extends FinanceRecordDialogPaymentsBaseProps {
  /** The product the dialog serves; it decides the fields and the contexts that exist. */
  category: 'saas'
  /** Clients the user can pick. */
  clients: readonly FinanceRecordDialogOption[]
}

export type FinanceRecordDialogPaymentsProps =
  | FinanceRecordDialogFintechPaymentsProps
  | FinanceRecordDialogSaasPaymentsProps

export interface FinanceRecordDialogStatementAdjustmentsProps
  extends FinanceRecordDialogBaseProps {
  /** Accounts the user can pick. */
  accounts: readonly FinanceRecordDialogAccount[]
  /** Categories the user can pick. */
  categories?: readonly FinanceRecordDialogOption[]
  /** The product the dialog serves; it decides the fields and the contexts that exist. */
  category: 'fintech' | 'saas'
  /** The record the dialog creates; the form and its fields follow it. */
  context: 'statementAdjustments'
  /** Entries the adjustment can point to. */
  entries?: readonly FinanceRecordDialogOption[]
  /** Called with the values when the user submits; the app saves them. */
  onSave: (
    values: FinanceRecordDialogStatementAdjustmentValues,
    meta: { mode: FinanceRecordDialogMode },
  ) => void | Promise<void>
  /** Values that fill the form; passing them turns the create dialog into the edit dialog. */
  values?: Partial<FinanceRecordDialogStatementAdjustmentValues>
}

export type FinanceRecordDialogProps =
  | FinanceRecordDialogAlvarasProps
  | FinanceRecordDialogCaseExpensesProps
  | FinanceRecordDialogClientMoneyProps
  | FinanceRecordDialogEntriesProps
  | FinanceRecordDialogPaymentsProps
  | FinanceRecordDialogStatementAdjustmentsProps
