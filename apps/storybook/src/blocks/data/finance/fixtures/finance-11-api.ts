import type { SavingsGoal } from '@tc96/blocks/data/finance/finance-11'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { householdGoals } from './finance-11-goals.ts'
import { finance11Definition } from '@tc96/blocks/data/finance/finance-11'
import { withTexts } from '@tc96/core/texts'
import { finance11Texts } from '@tc96/locales/pt-BR/blocks/data/finance'

export const goalsResource: CollectionResource<SavingsGoal> = {
  definition: withTexts(finance11Definition, finance11Texts),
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
