import type { BudgetLine } from '@tc96/blocks/data/finance/finance-10'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import {
  budgetMonthOf,
  householdBudgetLines,
  householdBudgetPreviousPlanned,
} from './finance-10-budget.ts'
import { finance10DefinitionPtBr } from './finance-10-definition-texts.ts'

/** The planned amounts not yet saved, by the id of the line. */
export type BudgetDrafts = Readonly<Record<string, number>>

const usedOf = ({ plannedCents, spentCents }: BudgetLine) =>
  plannedCents > 0 ? spentCents / plannedCents : null

export const budgetResource: CollectionResource<BudgetLine> = {
  definition: finance10DefinitionPtBr,
  events: ['copyPrevious', 'save'],
  fields: {
    left: ({ plannedCents, spentCents }) => plannedCents - spentCents,
    planned: 'plannedCents',
    spent: 'spentCents',
    used: usedOf,
  },
  path: '/api/finance/budget',
  propsOf: (stored) => ({ month: budgetMonthOf(stored) }),
  records: householdBudgetLines,
  reduce: (records, { event, payload }) => {
    if (event === 'save')
      return records.map((item) => ({
        ...item,
        plannedCents: (payload as BudgetDrafts)[item.id] ?? item.plannedCents,
      }))
    if (event === 'copyPrevious')
      return records.map((item) => ({
        ...item,
        plannedCents:
          householdBudgetPreviousPlanned[item.id] ?? item.plannedCents,
      }))
    return undefined
  },
}
