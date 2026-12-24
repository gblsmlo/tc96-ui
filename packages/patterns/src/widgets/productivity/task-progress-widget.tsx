'use client'

import { CardPanel } from '@tc96/primitives/card'
import {
  type AmountFormatOptions,
  formatAmount,
} from '@tc96/core/helpers/format'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useId } from 'react'
import { BarChart } from '../../charts/bar-chart'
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

const pointLabel = (point: TaskProgressPoint) => point.label
const pointValue = (point: TaskProgressPoint) => point.value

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
  const chartName = chartLabel ?? (typeof title === 'string' ? title : 'Chart')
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
        <div className="min-w-0" data-slot="task-progress-chart">
          <BarChart
            ariaLabel={chartName}
            data={data}
            formatValue={(value) =>
              formatAmount(value, format ?? { style: 'decimal' })
            }
            height={height}
            series={[
              { color, id: 'tasks', label: chartName, value: pointValue },
            ]}
            showValueAxis={false}
            x={pointLabel}
          />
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
