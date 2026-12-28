import type {
  StatusBadgeContractProps,
  StatusBadgeContractStatus,
} from '@tc96/core/contracts/status-badge'
import { cn } from '@tc96/utils'
import type * as React from 'react'
import { Badge, type BadgeProps } from '../../components/badge'
import { LabelText } from '../../internal/label-text'
import { TextClassContext } from '../../internal/text-class-context'

const looks: Record<
  StatusBadgeContractStatus,
  { background?: string; text: string }
> = {
  default: { text: 'text-secondary-foreground' },
  error: {
    background: 'bg-destructive/4 dark:bg-destructive/8',
    text: 'text-[color-mix(in_srgb,var(--color-destructive-foreground)_60%,var(--color-foreground))]',
  },
  plan: {
    background: 'bg-muted-foreground/4 dark:bg-muted-foreground/8',
    text: 'text-[color-mix(in_srgb,var(--color-muted-foreground)_60%,var(--color-foreground))]',
  },
  run: {
    background: 'bg-info/4 dark:bg-info/8',
    text: 'text-[color-mix(in_srgb,var(--color-info-foreground)_60%,var(--color-foreground))]',
  },
  success: {
    background: 'bg-success/4 dark:bg-success/8',
    text: 'text-[color-mix(in_srgb,var(--color-success-foreground)_60%,var(--color-foreground))]',
  },
  warning: {
    background: 'bg-warning/4 dark:bg-warning/8',
    text: 'text-[color-mix(in_srgb,var(--color-warning-foreground)_60%,var(--color-foreground))]',
  },
}

export interface StatusBadgeProps
  extends StatusBadgeContractProps, Omit<BadgeProps, 'variant'> {
  /** Drawn before the name. */
  icon?: React.ReactNode
}

/** A `Badge` whose color comes from what a status means. Its children name the status, since the color alone says nothing to a screen reader. */
export function StatusBadge({
  children,
  className,
  icon,
  size = 'default',
  status = 'default',
  ...props
}: StatusBadgeProps): React.ReactElement {
  const { background, text } = looks[status]

  return (
    <Badge
      className={cn(background, className)}
      size={size}
      variant="secondary"
      {...props}
    >
      <TextClassContext.Provider value={text}>
        <LabelText size={size === 'large' ? 'sm' : 'xs'}>
          {icon}
          {children}
        </LabelText>
      </TextClassContext.Provider>
    </Badge>
  )
}
