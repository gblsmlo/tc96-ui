import { Sparkline } from '@tc96/patterns/charts/sparkline'
import { Amount } from '@tc96/patterns/widgets/shared/amount'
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
import type { DashboardFormatter } from './format'
import type { DashboardKpi } from './types'

export interface DashboardKpiCardProps {
  /** Formatter that holds the locale and the currency of the numbers. */
  formatter: DashboardFormatter
  /** Indicator rendered by the card. */
  kpi: DashboardKpi
  /** Words screen readers hear before the change. */
  trendLabels: TrendIndicatorLabels
}

/** One KPI on `Widget`: the value, its change and an optional sparkline. */
export function DashboardKpiCard({
  formatter,
  kpi,
  trendLabels,
}: Readonly<DashboardKpiCardProps>) {
  const labelId = useId()
  const figures = (
    <div className="grid grid-cols-1 gap-2">
      <Amount
        className={widgetValueClassName.compact}
        dimFraction
        format={formatter.valueFormat(kpi.format)}
        value={kpi.value}
      />
      {kpi.delta === undefined ? null : (
        <div className="flex">
          <TrendIndicator
            format={formatter.valueFormat('percent')}
            labels={trendLabels}
            lowerIsBetter={kpi.lowerIsBetter}
            value={kpi.delta}
          />
        </div>
      )}
    </div>
  )

  return (
    <Widget
      aria-labelledby={labelId}
      className="h-full"
      data-kpi={kpi.id}
      density="compact"
    >
      <p className={cn('truncate', widgetTextClassName.label)} id={labelId}>
        {kpi.label}
      </p>
      {kpi.sparkline ? (
        <div className="flex items-end justify-between gap-4">
          <div className="flex-1">{figures}</div>
          <div
            className="flex w-1/2 min-w-0 max-w-40 justify-end"
            data-slot="dashboard-kpi-aside"
          >
            <Sparkline className="w-full" points={kpi.sparkline} />
          </div>
        </div>
      ) : (
        figures
      )}
    </Widget>
  )
}
