import type {
  SpinnerContractProps,
  SpinnerSize,
} from '@tc96/core/contracts/spinner'
import { cn } from '@tc96/utils'
import type * as React from 'react'
import { ActivityIndicator, View, type ViewProps } from 'react-native'

const boxClasses: Record<SpinnerSize, string> = {
  default: 'size-6',
  lg: 'size-8',
  sm: 'size-4',
}

// iOS draws only a 20 or a 36 point indicator, so a scale gives the sizes of the contract.
const indicators: Record<
  SpinnerSize,
  { scale: number; size: 'large' | 'small' }
> = {
  default: { scale: 24 / 20, size: 'small' },
  lg: { scale: 32 / 36, size: 'large' },
  sm: { scale: 16 / 20, size: 'small' },
}

type SpinnerName =
  | { 'aria-hidden': true; 'aria-label'?: undefined }
  | { 'aria-hidden'?: false; 'aria-label': string }

export type SpinnerProps = SpinnerContractProps &
  Omit<ViewProps, 'aria-hidden' | 'aria-label' | 'children'> &
  SpinnerName & {
    className?: string
    /** The color, as an `accent-*` class, such as `accent-primary`. */
    colorClassName?: string
  }

/**
 * The turning indicator of the platform, for work that has started and has no known end.
 * Name it after the work with `aria-label`; hide it with `aria-hidden` when visible text beside it already says it.
 */
export function Spinner({
  className,
  colorClassName = 'accent-foreground',
  size = 'default',
  ...props
}: SpinnerProps): React.ReactElement {
  const { scale, size: indicatorSize } = indicators[size]

  return (
    <View
      accessible={!props['aria-hidden']}
      className={cn('items-center justify-center', boxClasses[size], className)}
      role="progressbar"
      {...props}
    >
      <ActivityIndicator
        accessible={false}
        colorClassName={colorClassName}
        size={indicatorSize}
        style={{ transform: [{ scale }] }}
      />
    </View>
  )
}
