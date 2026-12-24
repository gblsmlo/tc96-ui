'use client'

import { CardPanel } from '@tc96/primitives/card'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { AreaChart } from '../../charts/area-chart'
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

const pointLabel = (point: BalancePoint) => point.label
const pointValue = (point: BalancePoint) => point.value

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
  const chartName = chartLabel ?? (typeof title === 'string' ? title : 'Chart')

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
        <div className="min-w-0" data-slot="balance-widget-chart">
          <AreaChart
            ariaLabel={chartName}
            baseline="data"
            data={data}
            formatValue={(amount) => formatAmount(amount, format)}
            height={height}
            series={[
              { color, id: 'balance', label: chartName, value: pointValue },
            ]}
            showValueAxis={false}
            x={pointLabel}
          />
        </div>
      </CardPanel>
    </WidgetShell>
  )
}
