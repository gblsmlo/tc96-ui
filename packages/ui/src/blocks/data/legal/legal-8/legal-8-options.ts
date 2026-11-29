import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type {
  Legal8FailureOrigin,
  Legal8FailureState,
  Legal8RunState,
  Legal8Sort,
  Legal8View,
} from './types'

export const legal8Views: readonly Legal8View[] = ['runs', 'failures']

export const legal8Sorts: readonly Legal8Sort[] = ['newest', 'oldest']

export const legal8FailureOrigins: readonly Legal8FailureOrigin[] = [
  'system',
  'external',
  'registration',
]

export const legal8RunStates: readonly Legal8RunState[] = [
  'queued',
  'running',
  'done',
  'failed',
  'dead',
]

export const legal8FailureStates: readonly Legal8FailureState[] = [
  'open',
  'resolved',
]

export const legal8RunStateAppearance = defineStatusAppearance<Legal8RunState>({
  dead: 'canceled',
  done: 'done',
  failed: 'blocked',
  queued: 'todo',
  running: 'in-progress',
})

export const legal8FailureStateAppearance =
  defineStatusAppearance<Legal8FailureState>({
    open: 'blocked',
    resolved: 'done',
  })
