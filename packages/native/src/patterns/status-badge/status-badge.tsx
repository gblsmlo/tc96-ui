import type { BadgeVariant } from '@tc96/core/contracts/badge'
import type {
  StatusBadgeContractProps,
  StatusBadgeContractStatus,
} from '@tc96/core/contracts/status-badge'
import type * as React from 'react'
import { Badge, type BadgeProps } from '../../components/badge'

const variants: Record<StatusBadgeContractStatus, BadgeVariant> = {
  default: 'secondary',
  error: 'error',
  plan: 'outline',
  run: 'info',
  success: 'success',
  warning: 'warning',
}

export interface StatusBadgeProps
  extends StatusBadgeContractProps, Omit<BadgeProps, 'variant'> {
  /** Drawn before the name. */
  icon?: React.ReactNode
}

/** A `Badge` whose color comes from what a status means. Its children name the status, since the color alone says nothing to a screen reader. */
export function StatusBadge({
  children,
  icon,
  status = 'default',
  ...props
}: StatusBadgeProps): React.ReactElement {
  return (
    <Badge variant={variants[status]} {...props}>
      {icon}
      {children}
    </Badge>
  )
}
