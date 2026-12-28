import { Badge, type BadgeProps } from '@tc96/primitives/badge'
import type { ReactElement } from 'react'
import { StatusBadge } from '../../status-badge/components/status-badge'
import type { DataGridColumnMeta } from '../types'

export interface DataGridValueBadgeProps extends Omit<BadgeProps, 'variant'> {
  meta: Pick<DataGridColumnMeta, 'badgeVariant' | 'statusTypes'>
  value: string
}

/** The badge of a `select` or `badge` cell: a `StatusBadge` when the column maps the value to a status, a `Badge` otherwise. */
export function DataGridValueBadge({
  children,
  meta,
  value,
  ...props
}: Readonly<DataGridValueBadgeProps>): ReactElement {
  const status =
    meta.statusTypes && Object.hasOwn(meta.statusTypes, value)
      ? meta.statusTypes[value]
      : undefined

  if (status)
    return (
      <StatusBadge status={status} {...props}>
        {children}
      </StatusBadge>
    )

  return (
    <Badge variant={meta.badgeVariant ?? 'secondary'} {...props}>
      {children}
    </Badge>
  )
}
