'use client'

import { CardPanel } from '@tc96/primitives/card'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Amount } from '../shared/amount'
import {
  TrendIndicator,
  type TrendIndicatorLabels,
} from '../shared/trend-indicator'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetPeriodToggle } from '../shared/widget-period-toggle'
import { WidgetShell } from '../shared/widget-shell'
import type { WidgetPeriodOption } from '../types'

/** One point of the balance chart. */
export interface BalancePoint {
  /** Axis and tooltip label of the point. */
  label: string
  /** Balance at the point. */
  value: number
}

/** Props of `BalanceWidget`. */
export interface BalanceWidgetProps<
  TPeriod extends string = string,
> extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /**
   * Change of the balance as a ratio (`0.0044`); the trend badge is hidden
   * when omitted.
   */
  change?: number
  /** Intl formatting options for the change. Defaults to a percentage. */
  changeFormat?: AmountFormatOptions
  /** Words screen readers hear before the change. Defaults to `Up`, `No change` and `Down`. */
  trendLabels?: TrendIndicatorLabels
  /** Caption next to the trend badge. */
  changeLabel?: ReactNode
  /**
   * Accessible name of the chart. Defaults to the title when it is a string,
   * else `Chart`.
   */
  chartLabel?: string
  /** Chart color. Defaults to `var(--chart-1)`. */
  color?: string
  /** Chart points in order. */
  data: readonly BalancePoint[]
  /** Intl formatting options for the amounts. */
  format?: AmountFormatOptions
  /** Chart height in pixels. Defaults to 160. */
  height?: number
  /** Called with the chosen period. */
  onPeriodChange?: (period: TPeriod) => void
  /** Active period. */
  period?: TPeriod
  /** Accessible name of the period toggle. */
  periodLabel?: string
  /** Periods offered in the header toggle; no toggle when omitted. */
  periods?: readonly WidgetPeriodOption<TPeriod>[]
  /** Card heading; also names the card region. */
  title: ReactNode
  /** Current balance shown above the chart. */
  value: number
}

function BalanceTooltip({
  active,
  format,
  payload,
}: {
  active?: boolean
  format?: AmountFormatOptions
  payload?: readonly { payload?: unknown }[]
}): ReactElement | null {
  const point = payload?.[0]?.payload as BalancePoint | undefined
  if (!active || !point) return null

  return (
    <div className="grid gap-0.5 rounded-lg border bg-popover px-2.5 py-1.5 text-popover-foreground text-xs shadow-(shadow:--chart-shadow)">
      <span className="text-muted-foreground">{point.label}</span>
      <span className="font-medium tabular-nums">
        {formatAmount(point.value, format)}
      </span>
    </div>
  )
}

/**
 * Card with the current balance, its change and an area chart of its history.
 */
export function BalanceWidget<TPeriod extends string = string>({
  change,
  changeFormat,
  changeLabel,
  chartLabel,
  className,
  color = 'var(--chart-1)',
  data,
  format,
  height = 160,
  onPeriodChange,
  period,
  periodLabel,
  periods,
  title,
  value,
  trendLabels,
  ...props
}: Readonly<BalanceWidgetProps<TPeriod>>): ReactElement {
  const titleId = useId()
  const gradientId = `balance-gradient-${useId().replace(/[^a-zA-Z0-9]/g, '')}`

  return (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-widget="balance"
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
          <Amount
            className="font-medium text-4xl leading-tight tracking-tight"
            dimFraction
            value={value}
            {...(format ? { format } : {})}
          />
          {change === undefined ? null : (
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <TrendIndicator
                value={change}
                {...(changeFormat ? { format: changeFormat } : {})}
                {...(trendLabels ? { labels: trendLabels } : {})}
              />
              {changeLabel}
            </div>
          )}
        </div>
        <div
          aria-label={
            chartLabel ?? (typeof title === 'string' ? title : 'Chart')
          }
          className="-mx-1 min-w-0"
          data-slot="balance-widget-chart"
          role="img"
          style={{ height }}
        >
          <ResponsiveContainer
            height="100%"
            initialDimension={{ height, width: 320 }}
            width="100%"
          >
            <AreaChart
              accessibilityLayer={false}
              data={[...data]}
              margin={{ bottom: 0, left: 4, right: 4, top: 4 }}
            >
              <defs>
                <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.24} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                axisLine={false}
                dataKey="label"
                interval="preserveStartEnd"
                minTickGap={24}
                tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                tickLine={false}
                tickMargin={8}
              />
              <YAxis domain={['dataMin', 'dataMax']} hide />
              <Tooltip
                content={(tooltip) => (
                  <BalanceTooltip
                    {...tooltip}
                    {...(format ? { format } : {})}
                  />
                )}
                cursor={{ stroke: 'var(--border)' }}
              />
              <Area
                activeDot={{ fill: color, r: 4, stroke: 'var(--card)' }}
                dataKey="value"
                fill={`url(#${gradientId})`}
                isAnimationActive={false}
                stroke={color}
                strokeWidth={2}
                type="monotone"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardPanel>
    </WidgetShell>
  )
}
