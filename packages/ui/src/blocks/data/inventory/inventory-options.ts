import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { InventoryStatus } from './types'

export const inventoryStatuses: readonly InventoryStatus[] = [
  'active',
  'draft',
  'archived',
]

export const inventoryStatusAppearance =
  defineStatusAppearance<InventoryStatus>({
    active: 'in-progress',
    archived: 'canceled',
    draft: 'backlog',
  })
