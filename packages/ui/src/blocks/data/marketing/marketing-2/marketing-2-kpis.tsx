import type { ReactNode } from 'react'
import type { TableFormatter } from '../../shared/table/format'
import { DeltaText } from './marketing-2-cells'
import type { Marketing2Labels, Marketing2Summary } from './types'

function Kpi({
  detail,
  id,
  label,
  value,
}: Readonly<{ detail: ReactNode; id: string; label: string; value: string }>) {
  return (
    <li
      className="grid min-w-0 content-start gap-1 bg-background p-4"
      data-kpi={id}
    >
      <span className="truncate text-muted-foreground text-xs">{label}</span>
      <span className="truncate font-semibold text-xl tabular-nums">
        {value}
      </span>
      <span className="truncate text-muted-foreground text-xs tabular-nums">
        {detail}
      </span>
    </li>
  )
}

/**
 * Band of indicators of `Marketing2`, drawn from `summary`. The block renders
 * it above the data; it computes nothing itself.
 */
export function Marketing2Kpis({
  formatter,
  labels,
  summary,
  total,
}: Readonly<{
  /**
   * Formatter for numbers, currency, percentages and dates, built from `locale`
   * and `currency`.
   */
  formatter: TableFormatter
  /** Resolved texts of the block, with every key present. */
  labels: Marketing2Labels
  /** The six indicators, already aggregated by the app. */
  summary: Marketing2Summary
  /** Number of campaigns, the denominator of the Abaixo da meta indicator. */
  total: number
}>) {
  const budgetShare = summary.budget > 0 ? summary.spend / summary.budget : 0

  return (
    <ul
      aria-label={labels.kpis}
      className="m-0 grid list-none grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border p-0 md:grid-cols-3 xl:grid-cols-6"
      data-slot="marketing-2-kpis"
    >
      <Kpi
        detail={labels.ofBudget(formatter.percent(budgetShare))}
        id="spend"
        label={labels.kpiSpend}
        value={formatter.compactMoney(summary.spend)}
      />
      <Kpi
        detail={labels.ctr(formatter.percent(summary.ctr, 2))}
        id="impressions"
        label={labels.kpiImpressions}
        value={formatter.compact(summary.impressions)}
      />
      <Kpi
        detail={
          <DeltaText
            favorableWhen="up"
            formatter={formatter}
            labels={labels}
            value={summary.conversionsDelta}
          />
        }
        id="conversions"
        label={labels.kpiConversions}
        value={formatter.number(summary.conversions)}
      />
      <Kpi
        detail={
          <DeltaText
            favorableWhen="down"
            formatter={formatter}
            labels={labels}
            value={summary.averageCpaDelta}
          />
        }
        id="cpa"
        label={labels.kpiCpa}
        value={formatter.money(summary.averageCpa, 2)}
      />
      <Kpi
        detail={labels.roasTarget(
          `${formatter.number(summary.roasTarget, 1)}x`,
        )}
        id="roas"
        label={labels.kpiRoas}
        value={`${formatter.number(summary.averageRoas, 1)}x`}
      />
      <Kpi
        detail={labels.ofCampaigns(total)}
        id="below-target"
        label={labels.kpiBelowTarget}
        value={formatter.number(summary.belowTarget)}
      />
    </ul>
  )
}
