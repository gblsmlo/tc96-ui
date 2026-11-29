import { propertyDisplayIcons } from '@tc96/ui/patterns/properties/core'
import type { DataOptionAppearance } from '../../shared/properties/types'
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

export const legal8RunStateAppearance = {
  dead: { icon: propertyDisplayIcons.status, tone: 'danger' },
  done: { icon: propertyDisplayIcons.status, tone: 'success' },
  failed: { icon: propertyDisplayIcons.status, tone: 'warning' },
  queued: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  running: { icon: propertyDisplayIcons.status, tone: 'info' },
} as const satisfies Record<Legal8RunState, DataOptionAppearance>

export const legal8FailureStateAppearance = {
  open: { icon: propertyDisplayIcons.status, tone: 'danger' },
  resolved: { icon: propertyDisplayIcons.status, tone: 'success' },
} as const satisfies Record<Legal8FailureState, DataOptionAppearance>
