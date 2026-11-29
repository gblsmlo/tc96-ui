import {
  MagnifyingGlassIcon,
  PaperPlaneTiltIcon,
  PencilSimpleIcon,
  TrayIcon,
} from '@phosphor-icons/react'
import { propertyDisplayIcons } from '@tc96/ui/patterns/properties/core'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Legal3Queue, Legal3Status } from './types'

export const legal3Queues: readonly Legal3Queue[] = [
  'intake',
  'drafting',
  'review',
  'filing',
]

export const legal3Statuses: readonly Legal3Status[] = [
  'pending',
  'done',
  'missed',
]

export const legal3QueueAppearance = {
  drafting: { icon: PencilSimpleIcon, tone: 'info' },
  filing: { icon: PaperPlaneTiltIcon, tone: 'success' },
  intake: { icon: TrayIcon, tone: 'neutral' },
  review: { icon: MagnifyingGlassIcon, tone: 'warning' },
} as const satisfies Record<Legal3Queue, DataOptionAppearance>

export const legal3StatusAppearance = {
  done: { icon: propertyDisplayIcons.status, tone: 'success' },
  missed: { icon: propertyDisplayIcons.status, tone: 'danger' },
  pending: { icon: propertyDisplayIcons.status, tone: 'warning' },
} as const satisfies Record<Legal3Status, DataOptionAppearance>

export const legal3ChipTones = {
  done: 'success',
  missed: 'destructive',
  pending: 'primary',
} as const satisfies Record<Legal3Status, string>
