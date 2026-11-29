import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { Marketing2Status } from './types'

export const marketing2Statuses: readonly Marketing2Status[] = [
  'active',
  'learning',
  'paused',
  'ended',
]

export const marketing2StatusAppearance =
  defineStatusAppearance<Marketing2Status>({
    active: 'in-progress',
    ended: 'done',
    learning: 'in-review',
    paused: 'todo',
  })
