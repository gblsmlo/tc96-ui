import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { MarketingStatus } from './types'

export const marketingStatuses: readonly MarketingStatus[] = [
  'active',
  'learning',
  'paused',
  'ended',
]

export const marketingStatusAppearance =
  defineStatusAppearance<MarketingStatus>({
    active: 'in-progress',
    ended: 'done',
    learning: 'in-review',
    paused: 'todo',
  })
