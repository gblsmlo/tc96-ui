import { Sparkline } from '@tc96/patterns/charts/sparkline'
import {
  TrendIndicator,
  type TrendIndicatorLabels,
} from '@tc96/patterns/widgets/shared/trend-indicator'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns/widgets/shared/widget-scale'
import { cn } from '@tc96/utils'
import { useId } from 'react'
import type { DashboardFormatter } from '../../shared/format'
import type { AgentDashboard1Kpi } from './types'

/**
 * The average duration, laid out as `DashboardKpiCard`, which writes only
 * numbers, money and percentages.
 */
export function AgentDashboard1DurationCard({
  formatDuration,
  formatter,
  kpi,
  label,
  trendLabels,
}: Readonly<{
  /** Writes the value, given in milliseconds. */
  formatDuration: (milliseconds: number) => string
  /** Formatter that holds the locale of the change. */
  formatter: DashboardFormatter
  /** Indicator rendered by the card. */
  kpi: AgentDashboard1Kpi
  /** Name of the indicator. */
  label: string
  /** Words screen readers hear before the change. */
  trendLabels: TrendIndicatorLabels
}>) {
  const labelId = useId()

  return (
    <Widget
      aria-labelledby={labelId}
      className="h-full"
      data-kpi="average-duration"
      density="compact"
    >
      <p className={cn('truncate', widgetTextClassName.label)} id={labelId}>
        {label}
      </p>
      <div className="flex items-end justify-between gap-4">
        <div className="grid flex-1 grid-cols-1 gap-2">
          <span className={widgetValueClassName.compact}>
            {formatDuration(kpi.value)}
          </span>
          {kpi.delta === undefined ? null : (
            <div className="flex">
              <TrendIndicator
                format={formatter.valueFormat('percent')}
                labels={trendLabels}
                lowerIsBetter
                value={kpi.delta}
              />
            </div>
          )}
        </div>
        {kpi.sparkline ? (
          <div className="flex w-1/2 min-w-0 max-w-40 justify-end">
            <Sparkline className="w-full" points={kpi.sparkline} />
          </div>
        ) : null}
      </div>
    </Widget>
  )
}
