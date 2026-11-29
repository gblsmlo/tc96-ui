import {
  CurrencyCircleDollarIcon,
  HandshakeIcon,
  HeadsetIcon,
  UserPlusIcon,
} from '@phosphor-icons/react'
import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Legal4Queue, Legal4Status } from './types'

export const legal4Queues: readonly Legal4Queue[] = [
  'onboarding',
  'service',
  'billing',
  'relationship',
]

export const legal4Statuses: readonly Legal4Status[] = [
  'prospect',
  'active',
  'defaulting',
  'inactive',
]

export const legal4QueueAppearance = {
  billing: { icon: CurrencyCircleDollarIcon, tone: 'warning' },
  onboarding: { icon: UserPlusIcon, tone: 'info' },
  relationship: { icon: HandshakeIcon, tone: 'success' },
  service: { icon: HeadsetIcon, tone: 'neutral' },
} as const satisfies Record<Legal4Queue, DataOptionAppearance>

export const legal4StatusAppearance = defineStatusAppearance<Legal4Status>({
  active: 'in-progress',
  defaulting: 'blocked',
  inactive: 'canceled',
  prospect: 'backlog',
})
