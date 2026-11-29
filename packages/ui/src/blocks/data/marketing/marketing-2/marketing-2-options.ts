import { propertyDisplayIcons } from '@tc96/ui/patterns/properties/core'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Marketing2Status } from './types'

export const marketing2Statuses: readonly Marketing2Status[] = [
  'active',
  'learning',
  'paused',
  'ended',
]

export const marketing2StatusAppearance = {
  active: { icon: propertyDisplayIcons.status, tone: 'success' },
  ended: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  learning: { icon: propertyDisplayIcons.status, tone: 'info' },
  paused: { icon: propertyDisplayIcons.status, tone: 'warning' },
} as const satisfies Record<Marketing2Status, DataOptionAppearance>
