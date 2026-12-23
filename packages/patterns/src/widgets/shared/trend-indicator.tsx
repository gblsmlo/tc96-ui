import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { TrendDirection } from '../types'

/** Screen reader prefix for each trend direction. */
export interface TrendIndicatorLabels {
  /** Prefix for a negative value. */
  down: string
  /** Prefix for a zero value. */
  flat: string
  /** Prefix for a positive value. */
  up: string
}

/** Props of `TrendIndicator`. */
export interface TrendIndicatorProps {
  /** Extra classes for the indicator. */
  className?: string
  /**
   * Intl formatting options. Defaults to a percentage, where the value is a
   * ratio (`0.0044` shows as 0.44%).
   */
  format?: AmountFormatOptions
  /**
   * Prefix read by screen readers, since the direction is only visual.
   * Defaults to `Alta de`, `Sem variação` and `Queda de`.
   */
  labels?: TrendIndicatorLabels
  /** Colors a rise as bad and a fall as good. Defaults to `false`. */
  lowerIsBetter?: boolean
  /**
   * `badge` uses the COSS Badge; `plain` is colored text, for charts. Defaults
   * to `badge`.
   */
  variant?: 'badge' | 'plain'
  /**
   * Signed change; its sign sets the direction and its absolute value is
   * shown.
   */
  value: number
}

const defaultLabels: TrendIndicatorLabels = {
  down: 'Queda de',
  flat: 'Sem variação',
  up: 'Alta de',
}

/**
 * Returns `up` for a positive value, `down` for a negative one and `flat` for
 * zero.
 */
export function trendDirection(value: number): TrendDirection {
  if (value > 0) return 'up'
  if (value < 0) return 'down'
  return 'flat'
}

const icons = {
  down: ArrowDownIcon,
  flat: MinusIcon,
  up: ArrowUpIcon,
} as const

const badgeVariants = {
  down: 'error',
  flat: 'secondary',
  up: 'success',
} as const

const plainTones = {
  down: 'text-destructive-foreground',
  flat: 'text-muted-foreground',
  up: 'text-success-foreground',
} as const

/** Arrow and figure showing whether a value went up, down or stayed flat. */
export function TrendIndicator({
  className,
  format = { style: 'percent' },
  labels = defaultLabels,
  lowerIsBetter = false,
  variant = 'badge',
  value,
}: Readonly<TrendIndicatorProps>): ReactElement {
  const direction = trendDirection(value)
  const toneDirection = trendDirection(lowerIsBetter ? -value : value)
  const Icon = icons[direction]
  const content = (
    <>
      <Icon aria-hidden="true" />
      <span className="sr-only">{labels[direction]} </span>
      {formatAmount(Math.abs(value), format)}
    </>
  )

  if (variant === 'plain') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1 font-medium text-sm tabular-nums [&_svg]:size-3.5 [&_svg]:shrink-0',
          plainTones[toneDirection],
          className,
        )}
        data-direction={direction}
        data-slot="trend-indicator"
      >
        {content}
      </span>
    )
  }

  return (
    <Badge
      className={cn('tabular-nums', className)}
      data-direction={direction}
      data-slot="trend-indicator"
      size="large"
      variant={badgeVariants[toneDirection]}
    >
      {content}
    </Badge>
  )
}
