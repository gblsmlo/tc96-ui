import type { FinancePartsOptions, FinanceRecordBase } from '../shared/types'

/** How far the spending of a line or of the month is from what was planned. */
export type BudgetState = 'over' | 'warning' | 'within'

/** The planned amount of one category in a month, against what was spent. */
export interface BudgetLine extends FinanceRecordBase {
  /** The planned amount is edited in place only when `true`. */
  canEdit?: boolean
  /** The line opens (reports `open`, for the expenses of the category) only when `true`. */
  canOpen?: boolean
  /** Name of the parent category when the line is a subcategory, shown under the title; one level only. */
  parent: string | null
  /** Planned amount in integer cents: the unsaved draft when there is one. */
  plannedCents: number
  /** The message a refused planned amount gets, shown under the cell. */
  plannedError?: string
  /** The stored planned amount, set while `plannedCents` holds an unsaved draft: the cell is marked as changed when the two differ. */
  savedPlannedCents?: number
  /** What was spent in the month, in integer cents. It arrives ready: the block never adds transactions. */
  spentCents: number
}

/** A budget line as `finance10Definition` lists it, with what `budgetRowOf` derives from the planned and the spent amounts. */
export interface BudgetRow extends BudgetLine {
  canOpen: boolean
  /** `plannedCents` differs from `savedPlannedCents`. */
  changed: boolean
  /** Planned less spent; negative when the line is over. */
  leftCents: number
  /** `warning` from the share that warns, `over` above the planned amount. */
  state: BudgetState
  /** Spent over planned, `null` when nothing is planned. */
  usedShare: number | null
}

/** The month as a whole, shown above the lines. */
export interface BudgetMonth {
  /** The month shown, as `YYYY-MM`; the block writes it in the locale and never reads a clock. */
  month: string
  /** Planned amount of the month, in integer cents. */
  plannedCents: number
  /** What was spent in the month, in integer cents. */
  spentCents: number
}

export interface Finance10PartsOptions extends FinancePartsOptions {
  /** The month as a whole; without it the strip above the lines is hidden. */
  readonly month?: BudgetMonth
  /** A save is in flight: the save bar shows its pending state and Copy last month is disabled. */
  readonly saving: boolean
  /** Unsaved planned amounts across every page; without it there is no save bar. */
  readonly unsavedCount?: number
  /** Share of the planned amount from which a line warns, as a ratio. */
  readonly warnFrom: number
}
