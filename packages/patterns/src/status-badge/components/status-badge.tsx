import { Badge, type BadgeProps } from '@tc96/primitives/badge'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import { PlayIcon, WarningCircleIcon, XCircleIcon } from '@phosphor-icons/react'
import type { ReactElement, ReactNode } from 'react'
import type { StatusType } from '../core'

const PlanIcon = statusAppearance.backlog.icon
const SuccessIcon = statusAppearance.done.icon

const appearance: Record<
  StatusType,
  { icon: ReactNode; variant: BadgeProps['variant'] }
> = {
  default: { icon: null, variant: 'secondary' },
  error: { icon: <XCircleIcon aria-hidden="true" />, variant: 'error' },
  plan: { icon: <PlanIcon aria-hidden="true" />, variant: 'outline' },
  run: { icon: <PlayIcon aria-hidden="true" />, variant: 'info' },
  success: { icon: <SuccessIcon aria-hidden="true" />, variant: 'success' },
  warning: {
    icon: <WarningCircleIcon aria-hidden="true" />,
    variant: 'warning',
  },
}

export interface StatusBadgeProps extends Omit<BadgeProps, 'variant'> {
  /** The name of the status, in the consumer's language. */
  children: ReactNode
  /** Sets the color and the icon. */
  status?: StatusType
}

/** A `Badge` whose color and icon come from the type of a status: `default`, `plan`, `run`, `success`, `warning` or `error`. */
export function StatusBadge({
  children,
  status = 'default',
  ...props
}: Readonly<StatusBadgeProps>): ReactElement {
  const { icon, variant } = appearance[status]

  return (
    <Badge data-status={status} variant={variant} {...props}>
      {icon}
      {children}
    </Badge>
  )
}
