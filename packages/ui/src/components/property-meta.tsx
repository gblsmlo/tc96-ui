import {
  CellSignalHighIcon,
  CircleHalfIcon,
  type IconWeight,
  MinusIcon,
  type Icon as PhosphorIcon,
} from '@phosphor-icons/react'
import {
  type PropertyTone,
  propertyToneClassName,
} from '@tc96/ui/lib/property-tone'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'

export { type PropertyTone, propertyToneClassName }

export interface PropertyMeta {
  icon: PhosphorIcon
  tone: PropertyTone
  weight?: IconWeight
}

export type WorkflowStatus =
  | 'backlog'
  | 'blocked'
  | 'canceled'
  | 'done'
  | 'in-progress'
  | 'in-review'
  | 'todo'

export const workflowStatusMeta = {
  backlog: { icon: CircleHalfIcon, tone: 'neutral' },
  blocked: { icon: CircleHalfIcon, tone: 'danger' },
  canceled: { icon: CircleHalfIcon, tone: 'neutral' },
  done: { icon: CircleHalfIcon, tone: 'teal' },
  'in-progress': { icon: CircleHalfIcon, tone: 'purple' },
  'in-review': { icon: CircleHalfIcon, tone: 'warning' },
  todo: { icon: CircleHalfIcon, tone: 'neutral' },
} as const satisfies Record<WorkflowStatus, PropertyMeta>

export type PriorityLevel = 'high' | 'low' | 'medium' | 'none' | 'urgent'

export const priorityMeta = {
  high: { icon: CellSignalHighIcon, tone: 'warning', weight: 'fill' },
  low: { icon: CellSignalHighIcon, tone: 'neutral', weight: 'fill' },
  medium: { icon: CellSignalHighIcon, tone: 'info', weight: 'fill' },
  none: { icon: MinusIcon, tone: 'neutral' },
  urgent: { icon: CellSignalHighIcon, tone: 'danger', weight: 'fill' },
} as const satisfies Record<PriorityLevel, PropertyMeta>

export interface PropertyMetaIconProps {
  className?: string
  meta: PropertyMeta
}

export function PropertyMetaIcon({
  className,
  meta,
}: Readonly<PropertyMetaIconProps>): ReactElement {
  const { icon: Icon, tone, weight } = meta

  return (
    <Icon
      aria-hidden="true"
      className={cn(propertyToneClassName[tone], className)}
      data-slot="property-meta-icon"
      data-tone={tone}
      weight={weight}
    />
  )
}
