import {
  MagnifyingGlassIcon,
  MicrophoneIcon,
  PencilSimpleIcon,
  TrayIcon,
} from '@phosphor-icons/react'
import { propertyDisplayIcons } from '@tc96/ui/patterns/properties/core'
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

export const legal1StatusAppearance = {
  active: { icon: propertyDisplayIcons.status, tone: 'info' },
  closed: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  settled: { icon: propertyDisplayIcons.status, tone: 'success' },
  suspended: { icon: propertyDisplayIcons.status, tone: 'warning' },
} as const satisfies Record<Legal1Status, DataOptionAppearance>

export const legal1Views: readonly Legal1View[] = ['all', 'lawsuits', 'matters']
