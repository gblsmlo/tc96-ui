import { describe, expect, it } from 'bun:test'
import {
  budgetInputOf,
  budgetLineOf,
  budgetRowOf,
  budgetShareOf,
  budgetStateOf,
  formatBudgetMonth,
  formatBudgetShare,
} from './budget-values'
import type { BudgetLine } from './types'

const line: BudgetLine = {
  id: 'groceries',
  parent: 'Food',
  plannedCents: 100_000,
  spentCents: 79_999,
  title: 'Groceries',
}

describe('budgetStateOf', () => {
  it('warns from 80% of the planned amount', () => {
    expect(budgetStateOf(100_000, 79_999)).toBe('within')
    expect(budgetStateOf(100_000, 80_000)).toBe('warning')
  })

  it('is over only above the planned amount', () => {
    expect(budgetStateOf(100_000, 100_000)).toBe('warning')
    expect(budgetStateOf(100_000, 100_001)).toBe('over')
  })

  it('takes the share that warns from the caller', () => {
    expect(budgetStateOf(100_000, 60_000, 0.5)).toBe('warning')
    expect(budgetStateOf(100_000, 49_999, 0.5)).toBe('within')
  })

  it('reads a line with nothing planned by what was spent', () => {
    expect(budgetStateOf(0, 0)).toBe('within')
    expect(budgetStateOf(0, 1)).toBe('over')
  })
})

describe('budgetShareOf', () => {
  it('is spent over planned, and nothing when nothing is planned', () => {
    expect(budgetShareOf(200_000, 50_000)).toBe(0.25)
    expect(budgetShareOf(0, 50_000)).toBeNull()
  })
})

describe('budgetRowOf', () => {
  it('derives what is left, the share and the state from the two amounts', () => {
    expect(budgetRowOf(line)).toMatchObject({
      changed: false,
      leftCents: 20_001,
      state: 'within',
    })
    expect(budgetRowOf({ ...line, spentCents: 112_000 })).toMatchObject({
      leftCents: -12_000,
      state: 'over',
      usedShare: 1.12,
    })
  })

  it('follows the draft of the planned amount', () => {
    const drafted = budgetLineOf({ ...line, spentCents: 90_000 }, 150_000)
    expect(drafted.savedPlannedCents).toBe(100_000)
    expect(budgetRowOf(drafted)).toMatchObject({
      changed: true,
      leftCents: 60_000,
      state: 'within',
      usedShare: 0.6,
    })
  })

  it('opens a line only when its record says so', () => {
    expect(budgetRowOf(line).canOpen).toBe(false)
    expect(budgetRowOf({ ...line, canOpen: true }).canOpen).toBe(true)
  })

  it('marks a line as changed only when the draft differs from the stored amount', () => {
    expect(budgetRowOf(budgetLineOf(line)).changed).toBe(false)
    expect(budgetRowOf(budgetLineOf(line, 100_000)).changed).toBe(false)
    expect(budgetRowOf(budgetLineOf(line, 0)).changed).toBe(true)
  })
})

describe('budgetLineOf', () => {
  it('keeps the message of a refused amount with the draft', () => {
    expect(budgetLineOf(line, 5, 'Too low')).toMatchObject({
      plannedCents: 5,
      plannedError: 'Too low',
      savedPlannedCents: 100_000,
    })
  })
})

describe('the texts of the cells', () => {
  it('writes the share as a whole percentage', () => {
    expect(formatBudgetShare(0.836, 'en-US')).toBe('84%')
    expect(formatBudgetShare(1.12, 'en-US')).toBe('112%')
  })

  it('writes the month in full in the locale, and leaves a text that is no month', () => {
    expect(formatBudgetMonth('2026-12', 'en-US')).toBe('December 2026')
    expect(formatBudgetMonth('2026-12', 'pt-BR')).toBe('dezembro de 2026')
    expect(formatBudgetMonth('Q4', 'en-US')).toBe('Q4')
  })

  it('writes the amount the planned cell edits with two decimals and no currency', () => {
    expect(budgetInputOf(180_050, 'en-US')).toBe('1,800.50')
    expect(budgetInputOf(180_050, 'pt-BR')).toBe('1.800,50')
  })
})
