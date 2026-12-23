import type { BudgetLine, Cents, Month } from '../../domain/types.ts'

const planOf = (
  workspaceId: string,
  month: Month,
  planned: Record<string, Cents>,
): BudgetLine[] =>
  Object.entries(planned).map(([categoryId, plannedCents]) => ({
    categoryId,
    month,
    plannedCents,
    workspaceId,
  }))

const homePlan = {
  'cat-housing': 280_000,
  'cat-market': 120_000,
  'cat-school': 100_000,
  'cat-bills': 45_000,
  'cat-health': 70_000,
  'cat-leisure': 40_000,
  'cat-transport': 70_000,
  'cat-contributions': 600_000,
}

const helenaPlan = {
  'cat-helena-home': 400_000,
  'cat-helena-food': 30_000,
  'cat-helena-care': 20_000,
  'cat-helena-shopping': 60_000,
}

export const budgetLines: BudgetLine[] = [
  ...planOf('ws-casa', '2026-09', homePlan),
  ...planOf('ws-casa', '2026-10', { ...homePlan, 'cat-appliances': 40_000 }),
  ...planOf('ws-casa', '2026-11', { ...homePlan, 'cat-appliances': 40_000 }),
  ...planOf('ws-casa', '2026-12', {
    ...homePlan,
    'cat-market': 100_000,
    'cat-appliances': 40_000,
    'cat-travel': 50_000,
    'cat-gifts': 60_000,
  }),
  ...planOf('ws-helena', '2026-11', helenaPlan),
  ...planOf('ws-helena', '2026-12', helenaPlan),
]
