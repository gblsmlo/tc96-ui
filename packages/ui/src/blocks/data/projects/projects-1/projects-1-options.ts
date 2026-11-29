import { propertyDisplayIcons } from '@tc96/ui/patterns/properties/core'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Projects1Status } from './types'

export const projects1Statuses: readonly Projects1Status[] = [
  'backlog',
  'todo',
  'inProgress',
  'review',
  'done',
]

export const projects1StatusAppearance = {
  backlog: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  done: { icon: propertyDisplayIcons.status, tone: 'success' },
  inProgress: { icon: propertyDisplayIcons.status, tone: 'warning' },
  review: { icon: propertyDisplayIcons.status, tone: 'info' },
  todo: { icon: propertyDisplayIcons.status, tone: 'info' },
} as const satisfies Record<Projects1Status, DataOptionAppearance>
