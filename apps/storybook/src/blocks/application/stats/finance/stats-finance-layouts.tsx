import {
  StatsFinance,
  type StatsFinanceSummary,
} from '@tc96/ui/blocks/application/stats/finance'
import type { StatsFinanceControls } from './stats-finance-controls.ts'
import { allAccountsSummary, oneAccountSummary } from './stats-finance-data.ts'

const withoutTrend = <TSummary extends StatsFinanceSummary>(
  summary: TSummary,
): TSummary => ({
  ...summary,
  inflowChange: undefined,
  outflowChange: undefined,
  previousPeriod: undefined,
})

export const ComposedStatsFinance = ({
  currency,
  error,
  pending,
  scope,
  status,
  trend,
}: Readonly<StatsFinanceControls>) => {
  const summary: StatsFinanceSummary =
    scope === 'all'
      ? allAccountsSummary
      : {
          ...oneAccountSummary,
          status: status === 'none' ? undefined : status,
        }
  return (
    <StatsFinance
      currency={currency}
      error={error}
      onRetry={() => undefined}
      pending={pending}
      summary={trend ? summary : withoutTrend(summary)}
    />
  )
}
