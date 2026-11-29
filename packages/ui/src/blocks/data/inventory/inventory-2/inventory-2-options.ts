import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { Inventory2Status } from './types'

export const inventory2Statuses: readonly Inventory2Status[] = [
  'active',
  'draft',
  'archived',
]

export const inventory2StatusAppearance =
  defineStatusAppearance<Inventory2Status>({
    active: 'in-progress',
    archived: 'canceled',
    draft: 'backlog',
  })
