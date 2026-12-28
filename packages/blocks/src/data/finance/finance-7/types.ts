import type {
  FinanceAccountType,
  FinancePartsOptions,
  FinanceRecordBase,
} from '../shared/types'

/** One account of a person or of a house, as `Finance7` takes it. */
export interface AccountBalance extends FinanceRecordBase {
  /** The account left daily use. Archive shows on an account that is not archived, Unarchive on one that is. */
  archived?: boolean
  /** Settled money now, in integer cents. Negative when the account is overdrawn. */
  balanceCents: number
  /** The row offers Adjust balance. Absent means no. */
  canAdjust?: boolean
  /** The row offers Archive or Unarchive. Absent means no. */
  canArchive?: boolean
  /** The row offers Edit. Absent means no. */
  canEdit?: boolean
  /** The row offers Transfer. Absent means no. */
  canTransfer?: boolean
  /** The balance at the end of the month, after what is still expected and the invoices due, in integer cents. */
  expectedBalanceCents: number
  /** The bank or the broker that holds it; `null` for money at hand. */
  institution: string | null
  /** Day of the last movement, as `YYYY-MM-DD`; `null` when it never moved. */
  lastMovementOn: string | null
  /** Groups the accounts. A missing or unknown type reads as `other`. */
  type: FinanceAccountType
}

/** An account as `finance7Definition` lists it: every boolean its actions read is set. */
export interface AccountBalanceRow extends AccountBalance {
  archived: boolean
  canAdjust: boolean
  canArchive: boolean
  canEdit: boolean
  canTransfer: boolean
}

/** Two balances added up by the consumer, in integer cents. */
export interface AccountBalanceSum {
  balanceCents: number
  expectedBalanceCents: number
}

/** The sums of every account the filters keep, on every page. `Finance7` draws them and never adds up `records`, which is one page. */
export interface AccountBalanceTotals {
  /** The total, drawn in the strip above the table. */
  all: AccountBalanceSum
  /** The subtotal of each type, drawn in its group row. A type left out shows none. */
  byType?: Readonly<Partial<Record<FinanceAccountType, AccountBalanceSum>>>
}

export interface Finance7PartsOptions extends FinancePartsOptions {
  /** The sums the block got in `totals`; without them no total and no subtotal is drawn. */
  readonly totals?: AccountBalanceTotals
}
