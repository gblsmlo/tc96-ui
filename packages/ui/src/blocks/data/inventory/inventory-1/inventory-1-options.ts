import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { Inventory1Status } from './types'

export const inventory1Statuses: readonly Inventory1Status[] = [
  'active',
  'draft',
  'archived',
]

export const inventory1StatusAppearance =
  defineStatusAppearance<Inventory1Status>({
    active: 'in-progress',
    archived: 'canceled',
    draft: 'backlog',
  })
