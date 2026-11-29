import { propertyDisplayIcons } from '@tc96/ui/patterns/properties/core'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Inventory1Status } from './types'

export const inventory1Statuses: readonly Inventory1Status[] = [
  'active',
  'draft',
  'archived',
]

export const inventory1StatusAppearance = {
  active: { icon: propertyDisplayIcons.status, tone: 'success' },
  archived: { icon: propertyDisplayIcons.status, tone: 'danger' },
  draft: { icon: propertyDisplayIcons.status, tone: 'warning' },
} as const satisfies Record<Inventory1Status, DataOptionAppearance>
