import type { PropertyOption } from '@tc96/patterns/properties/core'
import type { AccountType } from '@tc96/primitives/lib/vocabulary'
import type { DataCollectionPerson } from '../shared/collection/types'

export type FinanceContext =
  | 'clientMoney'
  | 'entries'
  | 'payments'
  | 'receivables'
  | 'statement'

export type FinanceTone = 'danger' | 'neutral' | 'warning'

export type FinanceDirection = 'in' | 'none' | 'out'

export type FinancePerson = DataCollectionPerson

export interface FinanceOption {
  id: string
  label: string
}

export type FinanceAccountType = AccountType

export interface FinanceAccount extends FinanceOption {
  type: FinanceAccountType
}

export interface FinanceCategory extends FinanceOption {
  direction?: 'expense' | 'income'
}

export interface FinanceToneText {
  label: string
  tone: FinanceTone
}

export interface FinanceRecordBase {
  id: string
  title: string
}

export type FinanceEntryKind =
  | 'client_money_in'
  | 'client_money_out'
  | 'expense'
  | 'expense_reimbursement'
  | 'fee'
  | 'other_income'
  | 'transfer'

export type FinanceEntryType = 'expense' | 'income' | 'transfer'

export type FinanceFeeType = 'contractual' | 'success' | 'sucumbencia'

export type FinanceSituation =
  | 'canceled'
  | 'open'
  | 'overdue'
  | 'renegotiated'
  | 'settled'

export interface FinanceEntry extends FinanceRecordBase {
  accountId: string | null
  amountCents: number
  canEdit?: boolean
  canEditAmount?: boolean
  canEditDue?: boolean
  canEditStatus?: boolean
  canSettle?: boolean
  caseId: string | null
  categoryId: string | null
  clientId: string | null
  counterpartAccountId?: string | null
  dueOn: string
  feeType: FinanceFeeType | null
  kind: FinanceEntryKind
  ownerId: string | null
  situation: FinanceSituation
  updatedAt?: string
}

export type FinanceEntryView = 'all' | 'payable' | 'receivable'

export type FinanceChargeStatus =
  | 'active'
  | 'amount_mismatch'
  | 'canceled'
  | 'paid'
  | 'paid_after_cancel'

export type FinanceChargeAction = 'issue' | 'reissue'

export interface FinanceInstallment {
  count: number
  number: number
}

export interface FinanceReceivable extends FinanceRecordBase {
  amountCents: number
  canContact: boolean
  canEditStatus?: boolean
  charge: FinanceChargeStatus | null
  chargeAction: FinanceChargeAction | null
  chargeFailedOn: string | null
  due: FinanceToneText
  installment: FinanceInstallment | null
  lastContact: string
  service: string
}

export type FinanceStatementLineKind =
  | 'opening'
  | 'reversal'
  | 'settlement'
  | 'transfer_in'
  | 'transfer_out'

export interface FinanceStatementLine extends FinanceRecordBase {
  amountCents: number
  balanceCents: number
  canEdit?: boolean
  categoryId: string | null
  counterpartAccount: string | null
  counterpartAccountType?: FinanceAccountType | null
  day: string
  entryId: string | null
  kind: FinanceStatementLineKind
  reason: string | null
}

export interface FinanceClientBalance extends FinanceRecordBase {
  balanceCents: number
}

export type FinancePaymentStatus = 'failed' | 'pending' | 'refunded' | 'settled'

export type FinancePaymentMethod = 'boleto' | 'card' | 'pix'

export interface FinancePayment extends FinanceRecordBase {
  amountCents: number
  canEditStatus?: boolean
  client: string
  lastFour: string | null
  method: FinancePaymentMethod
  occurredAt: string
  status: FinancePaymentStatus
}

/** A receivable as `financeReceivablesDefinition` lists it: the row actions read the two booleans `Finance` derives from `chargeAction`. */
export interface FinanceReceivableRow extends FinanceReceivable {
  canIssueCharge: boolean
  canReissueCharge: boolean
}

/** A statement line as `financeStatementDefinition` lists it: only a line with an `entryId` opens. */
export interface FinanceStatementRow extends FinanceStatementLine {
  canOpen: boolean
}

export interface FinanceStageOption {
  icon?: PropertyOption['icon']
  id: string
  label: string
  tone?: PropertyOption['tone']
}

export interface FinancePartsOptions {
  /** Accounts of the account cells; `Finance` passes its `accounts`. */
  readonly accounts: readonly FinanceAccount[]
  /** Categories the category cell offers; `Finance` passes its `categories`. */
  readonly categories: readonly FinanceCategory[]
  /** The last export failed: the statement shows the error notice. */
  readonly exportError: boolean
  /** An export is running: Exportar is disabled. */
  readonly exporting: boolean
  /** Formats integer cents in the currency and locale of the screen. */
  readonly formatAmount: (cents: number, direction?: FinanceDirection) => string
  /** The receivables were cut at the server limit: the notice shows. */
  readonly truncated: boolean
}
