import { Sparkline } from '@tc96/patterns/charts/sparkline'
import { MetricWidget } from '@tc96/patterns/stats/metric-widget'
import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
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

/** One KPI on `MetricWidget`: the value, its change and an optional sparkline. */
export function DashboardKpiCard({
  formatter,
  kpi,
  trendLabels,
}: Readonly<DashboardKpiCardProps>) {
  return (
    <MetricWidget
      aside={
        kpi.sparkline ? (
          <Sparkline className="w-full" points={kpi.sparkline} />
        ) : undefined
      }
      change={kpi.delta}
      changeFormat={formatter.valueFormat('percent')}
      className="h-full"
      data-kpi={kpi.id}
      format={formatter.valueFormat(kpi.format)}
      label={kpi.label}
      lowerIsBetter={kpi.lowerIsBetter}
      size="sm"
      trendLabels={trendLabels}
      value={kpi.value}
    />
  )
}
