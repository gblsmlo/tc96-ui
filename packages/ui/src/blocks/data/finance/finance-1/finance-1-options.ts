import { propertyDisplayIcons } from '@tc96/ui/patterns/properties/core'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Finance1Status } from './types'

export const finance1Statuses: readonly Finance1Status[] = [
  'settled',
  'pending',
  'refunded',
  'failed',
]

export const finance1StatusAppearance = {
  failed: { icon: propertyDisplayIcons.status, tone: 'danger' },
  pending: { icon: propertyDisplayIcons.status, tone: 'warning' },
  refunded: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  settled: { icon: propertyDisplayIcons.status, tone: 'success' },
} as const satisfies Record<Finance1Status, DataOptionAppearance>
