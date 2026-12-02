import { Badge } from '@tc96/ui/badge'
import type { GridFormatter } from '../../shared/grid/format'
import type { Revenue3Labels, Revenue3Summary } from './types'

/**
 * Band of indicators of `Revenue3`, drawn from `summary`. The block renders it
 * above the data; it computes nothing itself.
 */
export function Revenue3Kpis({
  formatter,
  labels,
  summary,
}: Readonly<{
  /**
   * Formatter for numbers, currency, percentages and dates, built from `locale`
   * and `currency`.
   */
  formatter: GridFormatter
  /** Resolved texts of the block, with every key present. */
  labels: Revenue3Labels
  /** The three portfolio indicators, already aggregated by the app. */
  summary: Revenue3Summary
}>) {
  const kpis = [
    {
      id: 'total-arr',
      label: labels.totalArr,
      tone: 'outline',
      value: formatter.compactMoney(summary.totalArr),
    },
    {
      id: 'portfolio-nrr',
      label: labels.portfolioNrr,
      tone: summary.portfolioNrr < 1 ? 'error' : 'success',
      value: formatter.percent(summary.portfolioNrr),
    },
    {
      id: 'at-risk-arr',
      label: labels.atRiskArr,
      tone: 'error',
      value: formatter.compactMoney(summary.atRiskArr),
    },
  ] as const

  return (
    <dl
      aria-label={labels.kpis}
      className="m-0 flex flex-wrap items-center gap-x-3 gap-y-1 divide-x"
      data-slot="revenue-3-kpis"
    >
      {kpis.map((kpi) => (
        <div
          className="flex items-center gap-2 pe-3 last:pe-0"
          data-kpi={kpi.id}
          key={kpi.id}
        >
          <dt className="text-muted-foreground text-xs">{kpi.label}</dt>
          <dd className="m-0">
            <Badge className="tabular-nums" variant={kpi.tone}>
              {kpi.value}
            </Badge>
          </dd>
        </div>
      ))}
    </dl>
  )
}
