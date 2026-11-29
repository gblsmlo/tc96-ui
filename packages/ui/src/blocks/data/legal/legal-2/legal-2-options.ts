import {
  ArrowsClockwiseIcon,
  ChatCircleIcon,
  PencilSimpleIcon,
  SignatureIcon,
} from '@phosphor-icons/react'
import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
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

export const legal2StatusAppearance = defineStatusAppearance<Legal2Status>({
  draft: 'backlog',
  expired: 'blocked',
  review: 'in-review',
  signed: 'done',
})
