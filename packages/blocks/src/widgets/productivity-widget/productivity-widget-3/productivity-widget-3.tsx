'use client'

import { useLocaleFormat } from '@tc96/primitives/lib/locale'
import { formatAmount } from '@tc96/core/helpers/format'
import type { ReactElement } from 'react'
import { BarChart } from '@tc96/patterns/charts/bar-chart'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { TrendIndicator } from '@tc96/patterns/widgets/shared/trend-indicator'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { ProductivityWidget3Skeleton } from './productivity-widget-3-skeleton'
import { defaultProductivityWidget3Labels } from './labels'
import type { ProductivityWidget3Props, TaskProgressPoint } from './types'

const pointLabel = (point: TaskProgressPoint) => point.label
const pointValue = (point: TaskProgressPoint) => point.value

/** Card with a bar chart of task progress and an optional change badge. */
export function ProductivityWidget3({
  action,
  change,
  changeFormat,
  changeLabel,
  className,
  color = 'var(--chart-1)',
  data,
  error,
  format: formatProp,
  height = 140,
  labels: labelsProp,
  onRetry,
  pending,
  stats,
  title,
  tone = 'default',
  ...props
}: Readonly<ProductivityWidget3Props>): ReactElement {
  const format = useLocaleFormat(formatProp)
  const labels = { ...defaultProductivityWidget3Labels, ...labelsProp }
  const chartName =
    labels.chart ?? (typeof title === 'string' ? title : 'Chart')
  const trend =
    change === undefined ? null : (
      <div className="flex items-center gap-2">
        <TrendIndicator
          value={change}
          {...(changeFormat ? { format: changeFormat } : {})}
          {...(labels.trend ? { labels: labels.trend } : {})}
        />
        {changeLabel}
      </div>
    )
  const card = (
    <Widget
      action={action}
      description={trend}
      empty={data.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<ProductivityWidget3Skeleton />}
      title={title}
      className={className}
      data-tone={tone}
      data-widget="task-progress"
      {...props}
    >
      <div className="min-w-0" data-slot="task-progress-chart">
        <BarChart
          ariaLabel={chartName}
          data={data}
          formatValue={(value) =>
            formatAmount(
              value,
              formatProp ? format : { locale: format.locale, style: 'decimal' },
            )
          }
          height={height}
          series={[{ color, id: 'tasks', label: chartName, value: pointValue }]}
          showValueAxis={false}
          x={pointLabel}
        />
      </div>
      {stats?.length ? <StatList stats={stats} variant="muted" /> : null}
    </Widget>
  )

  return tone === 'inverted' ? (
    <div className="dark contents" data-slot="task-progress-widget-scope">
      {card}
    </div>
  ) : (
    card
  )
}
