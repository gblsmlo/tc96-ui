import { propertyDisplayIcons } from '@tc96/ui/patterns/properties/core'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Finance2Status } from './types'

export const finance2Statuses: readonly Finance2Status[] = [
  'settled',
  'pending',
  'refunded',
  'failed',
]

export const finance2StatusAppearance = {
  failed: { icon: propertyDisplayIcons.status, tone: 'danger' },
  pending: { icon: propertyDisplayIcons.status, tone: 'warning' },
  refunded: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  settled: { icon: propertyDisplayIcons.status, tone: 'success' },
} as const satisfies Record<Finance2Status, DataOptionAppearance>
