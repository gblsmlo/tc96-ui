'use client'

import { CardPanel } from '@tc96/primitives/card'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import {
  TrendIndicator,
  type TrendIndicatorLabels,
} from '../shared/trend-indicator'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetPeriodToggle } from '../shared/widget-period-toggle'
import { WidgetShell } from '../shared/widget-shell'
import type { WidgetPeriodOption } from '../types'

/** One segment of a `ShareBar`. */
export interface MarketShareSegment {
  /** Change in the period, as a ratio (`0.0044`). */
  change?: number
  /**
   * Any CSS color. Defaults to the theme palette `--chart-1` to `--chart-5`.
   */
  color?: string
  /** Stable key of the segment. */
  id: string
  /** Segment name, announced to screen readers with its share. */
  label: string
  /** Weight of the segment; the share is computed over the sum. */
  value: number
}

/** Props of `ShareBar`. */
export interface ShareBarProps extends Omit<ComponentProps<'ul'>, 'children'> {
  /**
   * Intl formatting options for the segment changes. Defaults to a percentage.
   */
  changeFormat?: AmountFormatOptions
  /** Words screen readers hear before the change. Defaults to `Up`, `No change` and `Down`. */
  trendLabels?: TrendIndicatorLabels
  /** Locale used for the share announced to screen readers. */
  locale?: string
  /** Segments in display order. */
  segments: readonly MarketShareSegment[]
}

function segmentColor(segment: MarketShareSegment, index: number) {
  return segment.color ?? `var(--chart-${(index % 5) + 1})`
}

/** Horizontal bar split into segments sized by their share of the total. */
export function ShareBar({
  changeFormat,
  className,
  locale,
  segments,
  trendLabels,
  ...props
}: Readonly<ShareBarProps>): ReactElement {
  const total = segments.reduce(
    (sum, segment) => sum + Math.max(0, segment.value),
    0,
  )

  return (
    <ul
      className={cn('flex min-w-0 gap-0.5', className)}
      data-slot="share-bar"
      {...props}
    >
      {segments.map((segment, index) => {
        const share = total ? Math.max(0, segment.value) / total : 0
        return (
          // Sem min-w-0: um segmento estreito cresce até caber a variação.
          <li
            className="flex flex-col"
            data-slot="share-bar-segment"
            key={segment.id}
            style={{ flex: `${share} 1 0%` }}
          >
            <div className="flex h-8 items-start border-border/40 border-s ps-2">
              {segment.change === undefined ? null : (
                <TrendIndicator
                  className="whitespace-nowrap pe-1"
                  value={segment.change}
                  variant="plain"
                  {...(changeFormat ? { format: changeFormat } : {})}
                  {...(trendLabels ? { labels: trendLabels } : {})}
                />
              )}
            </div>
            <div
              aria-hidden="true"
              className="h-7 rounded-md"
              style={{ backgroundColor: segmentColor(segment, index) }}
            />
            <span className="sr-only">
              {segment.label}:{' '}
              {formatAmount(share, {
                style: 'percent',
                ...(locale ? { locale } : {}),
              })}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

/** Props of `MarketShareWidget`. */
export interface MarketShareWidgetProps<
  TPeriod extends string = string,
> extends Omit<ComponentProps<'div'>, 'title' | 'children'> {
  /** Content below the bar, usually an `AssetList`. */
  children?: ReactNode
  /**
   * Intl formatting options for the segment changes. Defaults to a percentage.
   */
  changeFormat?: AmountFormatOptions
  /** Words screen readers hear before the change. Defaults to `Up`, `No change` and `Down`. */
  trendLabels?: TrendIndicatorLabels
  /** Caption under the end of the bar. */
  endLabel?: ReactNode
  /** Locale used for the share announced to screen readers. */
  locale?: string
  /** Called with the chosen period. */
  onPeriodChange?: (period: TPeriod) => void
  /** Active period. */
  period?: TPeriod
  /** Accessible name of the period toggle. */
  periodLabel?: string
  /** Periods offered in the header toggle; no toggle when omitted. */
  periods?: readonly WidgetPeriodOption<TPeriod>[]
  /** Segments in display order. */
  segments: readonly MarketShareSegment[]
  /** Caption under the start of the bar. */
  startLabel?: ReactNode
  /** Card heading; also names the card region. */
  title: ReactNode
}

/** Card with a share bar by segment and room for a list below it. */
export function MarketShareWidget<TPeriod extends string = string>({
  changeFormat,
  children,
  className,
  endLabel,
  locale,
  onPeriodChange,
  period,
  periodLabel,
  periods,
  segments,
  startLabel,
  title,
  trendLabels,
  ...props
}: Readonly<MarketShareWidgetProps<TPeriod>>): ReactElement {
  const titleId = useId()

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="market-share"
      {...props}
    >
      <WidgetHeader
        action={
          periods?.length ? (
            <WidgetPeriodToggle
              options={periods}
              {...(period === undefined ? {} : { value: period })}
              {...(onPeriodChange ? { onValueChange: onPeriodChange } : {})}
              {...(periodLabel ? { 'aria-label': periodLabel } : {})}
            />
          ) : null
        }
        title={title}
        titleId={titleId}
      />
      <CardPanel className="grid gap-5">
        <div className="grid gap-2">
          <ShareBar
            segments={segments}
            {...(changeFormat ? { changeFormat } : {})}
            {...(trendLabels ? { trendLabels } : {})}
            {...(locale ? { locale } : {})}
          />
          {startLabel || endLabel ? (
            <div className="flex justify-between gap-3 text-muted-foreground text-xs">
              <span>{startLabel}</span>
              <span>{endLabel}</span>
            </div>
          ) : null}
        </div>
        {children}
      </CardPanel>
    </WidgetShell>
  )
}
