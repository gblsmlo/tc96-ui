import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { Marketing1Status } from './types'

export const marketing1Statuses: readonly Marketing1Status[] = [
  'active',
  'learning',
  'paused',
  'ended',
]

export const marketing1StatusAppearance =
  defineStatusAppearance<Marketing1Status>({
    active: 'in-progress',
    ended: 'done',
    learning: 'in-review',
    paused: 'todo',
  })
