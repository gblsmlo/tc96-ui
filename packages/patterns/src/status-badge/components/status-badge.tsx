import { Badge, type BadgeProps } from '@tc96/primitives/badge'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import { cn } from '@tc96/utils'
import { PlayIcon, WarningCircleIcon, XCircleIcon } from '@phosphor-icons/react'
import type { ReactElement, ReactNode } from 'react'
import type { StatusType } from '../core'

const PlanIcon = statusAppearance.backlog.icon
const SuccessIcon = statusAppearance.done.icon

const appearance: Record<StatusType, { className?: string; icon: ReactNode }> =
  {
    default: { icon: null },
    error: {
      className:
        'bg-destructive/4 text-[color-mix(in_srgb,var(--destructive-foreground)_60%,var(--foreground))] dark:bg-destructive/8',
      icon: <XCircleIcon aria-hidden="true" />,
    },
    plan: {
      className:
        'bg-muted-foreground/4 text-[color-mix(in_srgb,var(--muted-foreground)_60%,var(--foreground))] dark:bg-muted-foreground/8',
      icon: <PlanIcon aria-hidden="true" />,
    },
    run: {
      className:
        'bg-info/4 text-[color-mix(in_srgb,var(--info-foreground)_60%,var(--foreground))] dark:bg-info/8',
      icon: <PlayIcon aria-hidden="true" />,
    },
    success: {
      className:
        'bg-success/4 text-[color-mix(in_srgb,var(--success-foreground)_60%,var(--foreground))] dark:bg-success/8',
      icon: <SuccessIcon aria-hidden="true" />,
    },
    warning: {
      className:
        'bg-warning/4 text-[color-mix(in_srgb,var(--warning-foreground)_60%,var(--foreground))] dark:bg-warning/8',
      icon: <WarningCircleIcon aria-hidden="true" />,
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
  className,
  status = 'default',
  ...props
}: Readonly<StatusBadgeProps>): ReactElement {
  const { className: statusClassName, icon } = appearance[status]

  return (
    <Badge
      className={cn(statusClassName, className)}
      data-status={status}
      variant="secondary"
      {...props}
    >
      {icon}
      {children}
    </Badge>
  )
}
