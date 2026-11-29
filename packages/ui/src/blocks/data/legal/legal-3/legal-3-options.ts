import {
  MagnifyingGlassIcon,
  PaperPlaneTiltIcon,
  PencilSimpleIcon,
  TrayIcon,
} from '@phosphor-icons/react'
import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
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

export const legal3StatusAppearance = defineStatusAppearance<Legal3Status>({
  done: 'done',
  missed: 'blocked',
  pending: 'todo',
})

export const legal3ChipTones = {
  done: 'success',
  missed: 'destructive',
  pending: 'primary',
} as const satisfies Record<Legal3Status, string>
