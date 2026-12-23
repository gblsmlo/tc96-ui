import { expect, test } from 'vitest'
import { budgetAlert, budgetProgress } from '../../domain/budget.ts'
import type { Category, Transaction } from '../../domain/types.ts'
import { december, payment, purchase, transaction } from './fixtures.ts'

const category = (values: Partial<Category> & { id: string }): Category => ({
  archived: false,
  direction: 'expense',
  name: values.id,
  parentId: null,
  workspaceId: 'home',
  ...values,
})

const categories = [
  category({ id: 'food' }),
  category({ id: 'market', parentId: 'food' }),
  category({ id: 'leisure' }),
  category({ direction: 'income', id: 'salary' }),
]

const lineOf = (
  transactions: Transaction[],
  plannedCents = 10_000,
  categoryId = 'food',
) => {
  const [line] = budgetProgress({
    categories,
    financialMonth: december,
    lines: [
      { categoryId, month: '2026-12', plannedCents, workspaceId: 'home' },
      { categoryId, month: '2026-11', plannedCents: 1, workspaceId: 'home' },
    ],
    transactions,
  })
  if (!line) throw new Error('no line of December')
  return line
}

test('AC-11: the actual counts the purchases on a card and the subcategories, by date', () => {
  expect(
    lineOf(
      [
        transaction({ amountCents: 1000 }),
        purchase({ amountCents: 2000 }),
        transaction({ amountCents: 4000, categoryId: 'market' }),
        transaction({ amountCents: 8000, categoryId: 'leisure' }),
        transaction({ amountCents: 8000, date: '2026-11-30' }),
        transaction({ amountCents: 8000, date: '2027-01-01' }),
      ],
      20_000,
    ),
  ).toMatchObject({ actualCents: 7000, remainingCents: 13_000, status: 'ok' })
})

test('AC-11: invoice payments and transfers are not spending', () => {
  expect(
    lineOf([payment({ categoryId: 'food' }), transaction({ kind: 'transfer' })])
      .actualCents,
  ).toBe(0)
})

test('what is expected is told apart and does not raise the status', () => {
  expect(
    lineOf([transaction({ amountCents: 20_000, status: 'expected' })]),
  ).toMatchObject({ actualCents: 0, expectedCents: 20_000, status: 'ok' })
})

test.each([
  [7999, 'ok'],
  [8000, 'warning'],
  [10_000, 'warning'],
  [10_001, 'over'],
] as const)('AC-11: %i of 10000 cents is %s', (amountCents, status) => {
  expect(lineOf([transaction({ amountCents })])).toMatchObject({
    remainingCents: 10_000 - amountCents,
    status,
  })
})

test('AC-11: with nothing planned, nothing spent is ok and any cent is over', () => {
  expect(lineOf([], 0).status).toBe('ok')
  expect(lineOf([transaction({ amountCents: 1 })], 0).status).toBe('over')
})

test('an income line never warns', () => {
  const salary = transaction({
    amountCents: 50_000,
    categoryId: 'salary',
    kind: 'income',
  })
  expect(lineOf([salary], 10_000, 'salary')).toMatchObject({
    actualCents: 50_000,
    direction: 'income',
    status: 'ok',
  })
})

test('AC-17: an alert comes only when the line gets worse', () => {
  const ok = { status: 'ok' } as const
  const warning = { status: 'warning' } as const
  const over = { status: 'over' } as const
  expect(budgetAlert(ok, warning)).toBe('budget_warning')
  expect(budgetAlert(ok, over)).toBe('budget_over')
  expect(budgetAlert(warning, over)).toBe('budget_over')
  expect(budgetAlert(undefined, warning)).toBe('budget_warning')
  expect(budgetAlert(warning, warning)).toBeNull()
  expect(budgetAlert(over, over)).toBeNull()
  expect(budgetAlert(over, warning)).toBeNull()
})
