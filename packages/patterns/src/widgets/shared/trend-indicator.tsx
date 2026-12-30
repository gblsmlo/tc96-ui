import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from '@phosphor-icons/react'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { TrendDirection } from '../types'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultWidgetTexts } from '../lib/texts'
import { useLocaleTag } from '@tc96/primitives/lib/locale'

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
   * Defaults to `Up`, `No change` and `Down`.
   */
  labels?: TrendIndicatorLabels
  /** Colors a rise as bad and a fall as good. Defaults to `false`. */
  lowerIsBetter?: boolean
  /**
   * Signed change; its sign sets the direction and its absolute value is
   * shown.
   */
  value: number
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

const trendTones = {
  down: 'text-[color-mix(in_srgb,var(--destructive-foreground)_90%,var(--foreground))]',
  flat: 'text-muted-foreground',
  up: 'text-[color-mix(in_srgb,var(--success-foreground)_90%,var(--foreground))]',
} as const

/** Arrow and figure, in colored text with no background, showing whether a value went up, down or stayed flat. */
export function TrendIndicator({
  className,
  format = { style: 'percent' },
  labels: labelsProp,
  lowerIsBetter = false,
  value,
}: Readonly<TrendIndicatorProps>): ReactElement {
  const texts = usePatternTexts('widgets', defaultWidgetTexts)
  const labels = labelsProp ?? texts.trend
  const locale = useLocaleTag()
  const direction = trendDirection(value)
  const toneDirection = trendDirection(lowerIsBetter ? -value : value)
  const Icon = icons[direction]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium text-sm tabular-nums [&_svg]:size-3.5 [&_svg]:shrink-0',
        trendTones[toneDirection],
        className,
      )}
      data-direction={direction}
      data-slot="trend-indicator"
    >
      <Icon aria-hidden="true" />
      <span className="sr-only">{labels[direction]} </span>
      {formatAmount(Math.abs(value), { locale, ...format })}
    </span>
  )
}
