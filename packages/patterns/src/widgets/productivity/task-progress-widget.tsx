'use client'

import { CardPanel } from '@tc96/primitives/card'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { StatList, type WidgetStat } from '../shared/stat-list'
import {
  TrendIndicator,
  type TrendIndicatorLabels,
} from '../shared/trend-indicator'
import { WidgetHeader } from '../shared/widget-header'
import { WidgetPeriodToggle } from '../shared/widget-period-toggle'
import { WidgetShell } from '../shared/widget-shell'
import type { WidgetPeriodOption } from '../types'

/** One bar of the task progress chart. */
export interface TaskProgressPoint {
  /** Axis and tooltip label of the bar. */
  label: string
  /** Value of the bar. */
  value: number
}

/** Props of `TaskProgressWidget`. */
export interface TaskProgressWidgetProps<
  TPeriod extends string = string,
> extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /**
   * Change as a ratio (`0.0044`); the trend badge is hidden when omitted.
   * Shown in the header, or in the card body when `periods` has items.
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
  /** Bar color. Defaults to `var(--chart-1)`. */
  color?: string
  /** Bars in chart order. */
  data: readonly TaskProgressPoint[]
  /** Intl formatting options for the tooltip values. */
  format?: AmountFormatOptions
  /** Chart height in pixels. Defaults to 140. */
  height?: number
  /** Called with the chosen period. */
  onPeriodChange?: (period: TPeriod) => void
  /** Active period. */
  period?: TPeriod
  /** Accessible name of the period toggle. */
  periodLabel?: string
  /** Periods offered in the header toggle; no toggle when omitted. */
  periods?: readonly WidgetPeriodOption<TPeriod>[]
  /** Figures shown under the chart. */
  stats?: readonly WidgetStat[]
  /** Card heading; also names the card region. */
  title: ReactNode
  /**
   * `inverted` renders the card with the dark palette of the theme. Defaults
   * to `default`.
   */
  tone?: 'default' | 'inverted'
}

function TaskProgressTooltip({
  active,
  format,
  payload,
}: {
  active?: boolean
  format?: AmountFormatOptions
  payload?: readonly { payload?: unknown }[]
}): ReactElement | null {
  const point = payload?.[0]?.payload as TaskProgressPoint | undefined
  if (!active || !point) return null

  return (
    <div className="grid gap-0.5 rounded-lg border bg-popover px-2.5 py-1.5 text-popover-foreground text-xs shadow-(shadow:--chart-shadow)">
      <span className="text-muted-foreground">{point.label}</span>
      <span className="font-medium tabular-nums">
        {formatAmount(point.value, format ?? { style: 'decimal' })}
      </span>
    </div>
  )
}

/** Card with a bar chart of task progress and an optional change badge. */
export function TaskProgressWidget<TPeriod extends string = string>({
  change,
  changeFormat,
  changeLabel,
  chartLabel,
  className,
  color = 'var(--chart-1)',
  data,
  format,
  height = 140,
  onPeriodChange,
  period,
  periodLabel,
  periods,
  stats,
  title,
  tone = 'default',
  trendLabels,
  ...props
}: Readonly<TaskProgressWidgetProps<TPeriod>>): ReactElement {
  const titleId = useId()
  const card = (
    <WidgetShell
      density="medium"
      aria-labelledby={titleId}
      className={className}
      data-tone={tone}
      data-widget="task-progress"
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
          ) : change === undefined ? null : (
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <TrendIndicator
                value={change}
                {...(changeFormat ? { format: changeFormat } : {})}
                {...(trendLabels ? { labels: trendLabels } : {})}
              />
              {changeLabel}
            </div>
          )
        }
        title={title}
        titleId={titleId}
      />
      <CardPanel className="grid gap-5">
        {periods?.length && change !== undefined ? (
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <TrendIndicator
              value={change}
              {...(changeFormat ? { format: changeFormat } : {})}
              {...(trendLabels ? { labels: trendLabels } : {})}
            />
            {changeLabel}
          </div>
        ) : null}
        <div
          aria-label={
            chartLabel ?? (typeof title === 'string' ? title : 'Chart')
          }
          className="-mx-1 min-w-0"
          data-slot="task-progress-chart"
          role="img"
          style={{ height }}
        >
          <ResponsiveContainer
            height="100%"
            initialDimension={{ height, width: 320 }}
            width="100%"
          >
            <BarChart
              accessibilityLayer={false}
              barCategoryGap="28%"
              data={[...data]}
              margin={{ bottom: 0, left: 4, right: 4, top: 4 }}
            >
              <XAxis
                axisLine={false}
                dataKey="label"
                interval="preserveStartEnd"
                tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                tickLine={false}
                tickMargin={8}
              />
              <Tooltip
                content={(tooltip) => (
                  <TaskProgressTooltip
                    {...tooltip}
                    {...(format ? { format } : {})}
                  />
                )}
                cursor={{ fill: 'var(--muted)' }}
              />
              <Bar
                dataKey="value"
                fill={color}
                isAnimationActive={false}
                radius={[6, 6, 6, 6]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        {stats?.length ? <StatList stats={stats} /> : null}
      </CardPanel>
    </WidgetShell>
  )

  return tone === 'inverted' ? (
    <div className="dark contents" data-slot="task-progress-widget-scope">
      {card}
    </div>
  ) : (
    card
  )
}
