import {
  CheckCircleIcon,
  CircleDashedIcon,
  CircleIcon,
  MinusCircleIcon,
  PaperPlaneTiltIcon,
  PencilSimpleIcon,
  ProhibitIcon,
  XCircleIcon,
} from '@phosphor-icons/react'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Legal6Sort, Legal6Status, Legal6Tone, Legal6View } from './types'

export const legal6Views: readonly Legal6View[] = [
  'mine',
  'overdue',
  'today',
  'week',
  'unassigned',
  'all',
  'proposed',
  'awaiting-closure',
]

export const legal6Sorts: readonly Legal6Sort[] = ['fatal', 'internal']

export const legal6ToneClasses = {
  danger: 'text-destructive-foreground',
  neutral: 'text-muted-foreground',
  warning: 'text-warning-foreground',
} as const satisfies Record<Legal6Tone, string>

export const legal6Statuses: readonly Legal6Status[] = [
  'proposed',
  'open',
  'drafting',
  'filed',
  'done',
  'missed',
  'no_action',
  'cancelled',
]

export const legal6StatusAppearance = {
  cancelled: { icon: ProhibitIcon, tone: 'neutral' },
  done: { icon: CheckCircleIcon, tone: 'success' },
  drafting: { icon: PencilSimpleIcon, tone: 'info' },
  filed: { icon: PaperPlaneTiltIcon, tone: 'success' },
  missed: { icon: XCircleIcon, tone: 'danger' },
  no_action: { icon: MinusCircleIcon, tone: 'neutral' },
  open: { icon: CircleIcon, tone: 'info' },
  proposed: { icon: CircleDashedIcon, tone: 'warning' },
} as const satisfies Record<Legal6Status, DataOptionAppearance>

export function nextLegal6ViewWithItems(
  views: readonly Legal6View[],
  view: Legal6View,
  counts: Partial<Record<Legal6View, number>> | undefined,
): Legal6View | null {
  return (
    views
      .slice(views.indexOf(view) + 1)
      .find((later) => (counts?.[later] ?? 0) > 0) ?? null
  )
}
