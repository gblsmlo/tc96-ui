import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import type { BudgetLine, BudgetRow, BudgetState } from './types'

/** The share of the planned amount from which a line warns. */
export const budgetWarnFrom = 0.8

/** Where the spending stands: `over` above the planned amount, `warning` from `warnFrom` of it, `within` below that or when nothing is planned and nothing was spent. */
export function budgetStateOf(
  plannedCents: number,
  spentCents: number,
  warnFrom: number = budgetWarnFrom,
): BudgetState {
  if (spentCents > plannedCents) return 'over'
  if (plannedCents > 0 && spentCents >= plannedCents * warnFrom)
    return 'warning'
  return 'within'
}

/** Spent over planned as a ratio, or `null` when nothing is planned. */
export const budgetShareOf = (
  plannedCents: number,
  spentCents: number,
): number | null => (plannedCents > 0 ? spentCents / plannedCents : null)

/** The share as a whole percentage in the locale of the screen. */
export const formatBudgetShare = (share: number, locale: string): string =>
  formatAmount(share, { locale, maximumFractionDigits: 0, style: 'percent' })

/** The text the planned cell edits: the amount with two decimals and no currency. */
export const budgetInputOf = (cents: number, locale: string): string =>
  formatAmount(cents / 100, {
    locale,
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
    style: 'decimal',
  })

/** A line with an unsaved planned amount laid over the stored one, and the message of a refused value. */
export function budgetLineOf<TLine extends BudgetLine>(
  line: TLine,
  draftCents?: number,
  error?: string,
): TLine {
  return {
    ...line,
    plannedCents: draftCents ?? line.plannedCents,
    plannedError: error,
    savedPlannedCents: line.plannedCents,
  }
}

/** The row of a line: what is left, the share used and its state, derived from the planned and the spent amounts. */
export function budgetRowOf(
  line: BudgetLine,
  warnFrom: number = budgetWarnFrom,
): BudgetRow {
  const { plannedCents, savedPlannedCents, spentCents } = line
  return {
    ...line,
    canOpen: line.canOpen === true,
    changed:
      savedPlannedCents !== undefined && savedPlannedCents !== plannedCents,
    leftCents: plannedCents - spentCents,
    state: budgetStateOf(plannedCents, spentCents, warnFrom),
    usedShare: budgetShareOf(plannedCents, spentCents),
  }
}

/** A month (`YYYY-MM`) written in full in the locale, such as "December 2026"; the text as given when it is not a month. */
export function formatBudgetMonth(month: string, locale: string): string {
  const parsed = parseDayOrInstant(`${month.slice(0, 7)}-01`)
  return parsed ? formatDate(parsed, 'monthLong', { locale }) : month
}
