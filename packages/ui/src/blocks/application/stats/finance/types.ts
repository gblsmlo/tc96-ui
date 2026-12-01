import type { StatsLoadLabels, StatsLoadProps } from '../shared/types'

export type StatsFinanceAccountStatus = 'divergent' | 'pending' | 'reconciled'

export type StatsFinanceScope = 'account' | 'all'

interface StatsFinanceSummaryBase {
  closingBalanceCents: number
  from: string
  inflowCents: number
  inflowChange?: number
  openingBalanceCents: number
  outflowCents: number
  outflowChange?: number
  previousPeriod?: string
  to: string
}

export interface StatsFinanceAllAccountsSummary
  extends StatsFinanceSummaryBase {
  account?: never
  scope: 'all'
  status?: never
}

export interface StatsFinanceOneAccountSummary extends StatsFinanceSummaryBase {
  account: string
  scope: 'account'
  status?: StatsFinanceAccountStatus
}

export type StatsFinanceSummary =
  | StatsFinanceAllAccountsSummary
  | StatsFinanceOneAccountSummary

export interface StatsFinanceLabels extends StatsLoadLabels {
  accountBalanceOn: (account: string, day: string) => string
  accountStatusDescriptions: Record<
    StatsFinanceAccountStatus,
    (account: string) => string
  >
  accountStatuses: Record<StatsFinanceAccountStatus, string>
  aggregateBalanceOn: (day: string) => string
  aggregateBankBalanceOn: (day: string) => string
  closingBalance: string
  inflow: string
  on: (day: string) => string
  openingBalance: string
  outflow: string
  title: string
  versus: (period: string) => string
}

export interface StatsFinanceLabelsOverride
  extends Partial<
    Omit<StatsFinanceLabels, 'accountStatusDescriptions' | 'accountStatuses'>
  > {
  accountStatusDescriptions?: Partial<
    StatsFinanceLabels['accountStatusDescriptions']
  >
  accountStatuses?: Partial<StatsFinanceLabels['accountStatuses']>
}

export interface StatsFinanceProps extends StatsLoadProps {
  className?: string
  currency?: string
  labels?: StatsFinanceLabelsOverride
  locale?: string
  summary: StatsFinanceSummary
}
