import { propertyDisplayIcons } from '@tc96/ui/patterns/properties/core'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Inventory2Status } from './types'

export const inventory2Statuses: readonly Inventory2Status[] = [
  'active',
  'draft',
  'archived',
]

export const inventory2StatusAppearance = {
  active: { icon: propertyDisplayIcons.status, tone: 'success' },
  archived: { icon: propertyDisplayIcons.status, tone: 'danger' },
  draft: { icon: propertyDisplayIcons.status, tone: 'warning' },
} as const satisfies Record<Inventory2Status, DataOptionAppearance>
