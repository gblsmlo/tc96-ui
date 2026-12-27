import type {
  AlertContractProps,
  AlertVariant,
} from '@tc96/core/contracts/alert'
import { cn } from '@tc96/utils'
import { cva } from 'class-variance-authority'
import * as React from 'react'
import { View, type ViewProps } from 'react-native'
import { isPart } from '../../internal/parts'
import { TextClassContext } from '../../internal/text-class-context'
import { Text, type TextProps } from '../text/text'

export const alertVariants = cva(
  'w-full flex-row items-start gap-2 rounded-xl border border-border px-3.5 py-3',
  {
    defaultVariants: { variant: 'default' },
    variants: {
      variant: {
        default: 'bg-transparent dark:bg-input/32',
        error: 'bg-destructive/4',
        info: 'bg-info/4',
        success: 'bg-success/4',
        warning: 'bg-warning/4',
      } satisfies Record<AlertVariant, string>,
    },
  },
)

export interface AlertProps extends AlertContractProps, ViewProps {
  className?: string
  /** `alert` by default. Pass `status` for a message that is on screen from the first render. */
  role?: 'alert' | 'status'
}

/**
 * A callout in the flow of the screen for something the person should know or act on now.
 * `AlertTitle` and `AlertDescription` are read as one message, and `AlertAction` goes under them. Any other direct child is the icon, in a column of its own.
 * Android announces the message when it appears; iOS does not.
 */
export function Alert({
  children,
  className,
  role = 'alert',
  variant,
  ...props
}: AlertProps): React.ReactElement {
  const items = React.Children.toArray(children)
  const isAction = (child: React.ReactNode) => isPart(child, AlertAction)
  const isMessage = (child: React.ReactNode) =>
    isPart(child, AlertTitle) || isPart(child, AlertDescription)

  return (
    <TextClassContext.Provider value="text-card-foreground">
      <View className={cn(alertVariants({ variant }), className)} {...props}>
        {items.filter((child) => !isAction(child) && !isMessage(child))}
        <View className="flex-1 gap-2">
          <View
            accessible
            aria-live={role === 'alert' ? 'assertive' : 'polite'}
            className="gap-0.5"
            role={role}
          >
            {items.filter(isMessage)}
          </View>
          {items.filter(isAction)}
        </View>
      </View>
    </TextClassContext.Provider>
  )
}

export function AlertTitle(props: TextProps): React.ReactElement {
  return <Text foreground="inherit" size="sm" weight="medium" {...props} />
}

/** The muted body text of an `Alert`. */
export function AlertDescription(props: TextProps): React.ReactElement {
  return <Text foreground="muted" size="sm" {...props} />
}

export interface AlertActionProps extends ViewProps {
  className?: string
}

/** The buttons of an `Alert`, in a row under the text. */
export function AlertAction({
  className,
  ...props
}: AlertActionProps): React.ReactElement {
  return (
    <View className={cn('flex-row flex-wrap gap-1', className)} {...props} />
  )
}
