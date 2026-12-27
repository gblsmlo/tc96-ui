import type {
  BadgeContractProps,
  BadgeSize,
  BadgeVariant,
} from '@tc96/core/contracts/badge'
import { cn } from '@tc96/utils'
import { cva } from 'class-variance-authority'
import type * as React from 'react'
import { View, type ViewProps } from 'react-native'
import { LabelText } from '../../internal/label-text'
import { TextClassContext } from '../../internal/text-class-context'

export const badgeVariants = cva(
  'flex-row items-center justify-center gap-1 self-start rounded-sm border border-transparent',
  {
    defaultVariants: { size: 'default', variant: 'primary' },
    variants: {
      size: {
        default: 'min-h-5 min-w-5 px-1',
        large: 'min-h-6 min-w-6 px-1.5',
      } satisfies Record<BadgeSize, string>,
      variant: {
        destructive: 'bg-destructive',
        error: 'bg-destructive/8 dark:bg-destructive/16',
        info: 'bg-info/8 dark:bg-info/16',
        outline: 'border-input bg-background dark:bg-input/32',
        primary: 'bg-primary',
        secondary: 'bg-secondary',
        success: 'bg-success/8 dark:bg-success/16',
        warning: 'bg-warning/8 dark:bg-warning/16',
      } satisfies Record<BadgeVariant, string>,
    },
  },
)

const labelClasses: Record<BadgeVariant, string> = {
  destructive: 'text-white',
  error: 'text-destructive-foreground',
  info: 'text-info-foreground',
  outline: 'text-foreground',
  primary: 'text-primary-foreground',
  secondary: 'text-secondary-foreground',
  success: 'text-success-foreground',
  warning: 'text-warning-foreground',
}

export interface BadgeProps extends BadgeContractProps, ViewProps {
  className?: string
}

/**
 * A short label next to the thing it describes: a status, a stage, a count, a plan.
 * A count is round with `className="rounded-full"`.
 */
export function Badge({
  children,
  className,
  size = 'default',
  variant = 'primary',
  ...props
}: BadgeProps): React.ReactElement {
  return (
    <TextClassContext.Provider value={labelClasses[variant]}>
      <View
        className={cn(badgeVariants({ size, variant }), className)}
        {...props}
      >
        <LabelText size={size === 'large' ? 'sm' : 'xs'}>{children}</LabelText>
      </View>
    </TextClassContext.Provider>
  )
}
