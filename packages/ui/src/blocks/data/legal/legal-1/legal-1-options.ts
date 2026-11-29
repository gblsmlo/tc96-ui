import {
  MagnifyingGlassIcon,
  MicrophoneIcon,
  PencilSimpleIcon,
  TrayIcon,
} from '@phosphor-icons/react'
import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type {
  Legal1Phase,
  Legal1Queue,
  Legal1Status,
  Legal1View,
} from './types'

export const legal1Queues: readonly Legal1Queue[] = [
  'intake',
  'drafting',
  'hearings',
  'review',
]

export const legal1Statuses: readonly Legal1Status[] = [
  'active',
  'suspended',
  'settled',
  'closed',
]

export const legal1Phases: readonly Legal1Phase[] = [
  'filing',
  'evidence',
  'judgment',
  'appeal',
  'enforcement',
]

export const legal1QueueAppearance = {
  drafting: { icon: PencilSimpleIcon, tone: 'info' },
  hearings: { icon: MicrophoneIcon, tone: 'warning' },
  intake: { icon: TrayIcon, tone: 'neutral' },
  review: { icon: MagnifyingGlassIcon, tone: 'info' },
} as const satisfies Record<Legal1Queue, DataOptionAppearance>

export const legal1StatusAppearance = defineStatusAppearance<Legal1Status>({
  active: 'in-progress',
  closed: 'done',
  settled: 'done',
  suspended: 'backlog',
})

export const legal1Views: readonly Legal1View[] = ['all', 'lawsuits', 'matters']
