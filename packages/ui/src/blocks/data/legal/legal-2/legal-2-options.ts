import {
  ArrowsClockwiseIcon,
  ChatCircleIcon,
  PencilSimpleIcon,
  SignatureIcon,
} from '@phosphor-icons/react'
import { propertyDisplayIcons } from '@tc96/ui/patterns/properties/core'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Legal2Queue, Legal2Status } from './types'

export const legal2Queues: readonly Legal2Queue[] = [
  'drafting',
  'negotiation',
  'signature',
  'renewal',
]

export const legal2Statuses: readonly Legal2Status[] = [
  'draft',
  'review',
  'signed',
  'expired',
]

export const legal2QueueAppearance = {
  drafting: { icon: PencilSimpleIcon, tone: 'neutral' },
  negotiation: { icon: ChatCircleIcon, tone: 'info' },
  renewal: { icon: ArrowsClockwiseIcon, tone: 'warning' },
  signature: { icon: SignatureIcon, tone: 'info' },
} as const satisfies Record<Legal2Queue, DataOptionAppearance>

export const legal2StatusAppearance = {
  draft: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  expired: { icon: propertyDisplayIcons.status, tone: 'danger' },
  review: { icon: propertyDisplayIcons.status, tone: 'warning' },
  signed: { icon: propertyDisplayIcons.status, tone: 'success' },
} as const satisfies Record<Legal2Status, DataOptionAppearance>
