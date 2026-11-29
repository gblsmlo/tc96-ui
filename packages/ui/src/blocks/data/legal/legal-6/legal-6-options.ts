import { propertyDisplayIcons } from '@tc96/ui/patterns/properties/core'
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
  cancelled: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  done: { icon: propertyDisplayIcons.status, tone: 'success' },
  drafting: { icon: propertyDisplayIcons.status, tone: 'info' },
  filed: { icon: propertyDisplayIcons.status, tone: 'success' },
  missed: { icon: propertyDisplayIcons.status, tone: 'danger' },
  no_action: { icon: propertyDisplayIcons.status, tone: 'neutral' },
  open: { icon: propertyDisplayIcons.status, tone: 'info' },
  proposed: { icon: propertyDisplayIcons.status, tone: 'warning' },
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
