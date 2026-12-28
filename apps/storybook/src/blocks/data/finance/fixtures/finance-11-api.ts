import type { SavingsGoal } from '@tc96/blocks/data/finance/finance-11'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { finance11DefinitionPtBr } from './finance-11-definition-texts.ts'
import { householdGoals } from './finance-11-goals.ts'

export const goalsResource: CollectionResource<SavingsGoal> = {
  definition: finance11DefinitionPtBr,
  fields: {
    date: 'endsOn',
    left: ({ savedCents, targetCents }) => targetCents - savedCents,
    monthly: 'monthlyCents',
    owner: 'ownerId',
  },
  path: '/api/finance/goals',
  records: householdGoals,
  reduce: (records, { action, ids }) => {
    if (action !== 'pause' && action !== 'resume') return undefined
    return records.map((item) =>
      ids?.includes(item.id)
        ? { ...item, state: action === 'pause' ? 'paused' : 'on_time' }
        : item,
    )
  },
}
