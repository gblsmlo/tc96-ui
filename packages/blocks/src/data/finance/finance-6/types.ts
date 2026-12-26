import type { FinancePartsOptions, FinanceRecordBase } from '../shared/types'

/** A purchase paid in installments, as `finance6Definition` lists it. */
export interface InstallmentPurchase extends FinanceRecordBase {
  /** Amount of each installment. */
  amountCents: number
  /** Card that charges it. */
  card: string
  /** Number of installments. */
  count: number
  /** Month of the last installment, as `YYYY-MM-DD`. */
  endsOn: string
  /** Installments already charged. */
  paid: number
  /** What is still owed. */
  remainingCents: number
}

/** What the installments take in one month. */
export interface InstallmentMonth {
  amountCents: number
  id: string
  /** Name of the month, already written for the reader. */
  label: string
}

export interface Finance6PartsOptions extends FinancePartsOptions {
  /** ISO currency code of the field that tries a purchase. */
  readonly currency: string
  /** The next months, in order; without them the strip is hidden. */
  readonly months: readonly InstallmentMonth[]
}
