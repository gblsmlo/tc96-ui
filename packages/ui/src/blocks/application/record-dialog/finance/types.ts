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
  cases?: readonly FinanceRecordDialogOption[]
  category: 'lawtech'
  contracts?: readonly FinanceRecordDialogOption[]
  costCenters?: readonly FinanceRecordDialogOption[]
}

export interface FinanceRecordDialogSaasEntriesProps
  extends FinanceRecordDialogEntriesBaseProps {
  category: 'saas'
}

export type FinanceRecordDialogEntriesProps =
  | FinanceRecordDialogLawtechEntriesProps
  | FinanceRecordDialogSaasEntriesProps

export interface FinanceRecordDialogCaseExpensesProps
  extends FinanceRecordDialogBaseProps {
  accounts: readonly FinanceRecordDialogAccount[]
  canReimburse?: boolean
  categories: readonly FinanceRecordDialogCategoryOption[]
  category: 'lawtech'
  context: 'caseExpenses'
  costCenters?: readonly FinanceRecordDialogOption[]
  onSave: (values: FinanceRecordDialogCaseExpenseValues) => void | Promise<void>
  target: FinanceRecordDialogOption
  values?: Partial<FinanceRecordDialogCaseExpenseValues>
}

export interface FinanceRecordDialogAlvarasProps
  extends FinanceRecordDialogBaseProps {
  accounts: readonly FinanceRecordDialogAccount[]
  category: 'lawtech'
  context: 'alvaras'
  division?: FinanceRecordDialogAlvaraDivision
  divisionError?: string
  divisionLoading?: boolean
  lawsuit: { id: string; title: string }
  onPreview: (input: FinanceRecordDialogAlvaraPreviewInput) => void
  onSave: (
    values: FinanceRecordDialogAlvaraValues,
    division: FinanceRecordDialogAlvaraDivision,
  ) => void | Promise<void>
  previewDelayMs?: number
  sucumbenciaPayers?: readonly FinanceRecordDialogOption[]
}

export interface FinanceRecordDialogClientMoneyProps
  extends FinanceRecordDialogBaseProps {
  accounts: readonly FinanceRecordDialogAccount[]
  cases?: readonly FinanceRecordDialogOption[]
  category: 'lawtech'
  clients: readonly FinanceRecordDialogOption[]
  context: 'clientMoney'
  currentUserId?: string
  kind: FinanceRecordDialogClientMoneyKind
  onSave: (
    values: FinanceRecordDialogClientMoneyValues,
    meta: {
      mode: FinanceRecordDialogMode
      type: FinanceRecordDialogClientMoneyKind
    },
  ) => void | Promise<void>
  owners: readonly FinanceRecordDialogPerson[]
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
  category: 'fintech'
}

export interface FinanceRecordDialogSaasPaymentsProps
  extends FinanceRecordDialogPaymentsBaseProps {
  category: 'saas'
  clients: readonly FinanceRecordDialogOption[]
}

export type FinanceRecordDialogPaymentsProps =
  | FinanceRecordDialogFintechPaymentsProps
  | FinanceRecordDialogSaasPaymentsProps

export interface FinanceRecordDialogStatementAdjustmentsProps
  extends FinanceRecordDialogBaseProps {
  accounts: readonly FinanceRecordDialogAccount[]
  categories?: readonly FinanceRecordDialogOption[]
  category: 'fintech' | 'saas'
  context: 'statementAdjustments'
  entries?: readonly FinanceRecordDialogOption[]
  onSave: (
    values: FinanceRecordDialogStatementAdjustmentValues,
    meta: { mode: FinanceRecordDialogMode },
  ) => void | Promise<void>
  values?: Partial<FinanceRecordDialogStatementAdjustmentValues>
}

export type FinanceRecordDialogProps =
  | FinanceRecordDialogAlvarasProps
  | FinanceRecordDialogCaseExpensesProps
  | FinanceRecordDialogClientMoneyProps
  | FinanceRecordDialogEntriesProps
  | FinanceRecordDialogPaymentsProps
  | FinanceRecordDialogStatementAdjustmentsProps
