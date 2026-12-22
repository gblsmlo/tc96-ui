import type { StatsLoadLabels, StatsLoadProps } from '../shared/types'

export type Stats8AccountStatus = 'divergent' | 'pending' | 'reconciled'

export type Stats8Scope = 'account' | 'all'

interface Stats8SummaryBase {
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

export interface Stats8AllAccountsSummary extends Stats8SummaryBase {
  account?: never
  scope: 'all'
  status?: never
}

export interface Stats8OneAccountSummary extends Stats8SummaryBase {
  account: string
  scope: 'account'
  status?: Stats8AccountStatus
}

export type Stats8Summary = Stats8AllAccountsSummary | Stats8OneAccountSummary

export interface Stats8Labels extends StatsLoadLabels {
  accountBalanceOn: (account: string, day: string) => string
  accountStatusDescriptions: Record<
    Stats8AccountStatus,
    (account: string) => string
  >
  accountStatuses: Record<Stats8AccountStatus, string>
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

export interface Stats8LabelsOverride extends Partial<
  Omit<Stats8Labels, 'accountStatusDescriptions' | 'accountStatuses'>
> {
  accountStatusDescriptions?: Partial<Stats8Labels['accountStatusDescriptions']>
  accountStatuses?: Partial<Stats8Labels['accountStatuses']>
}

export interface Stats8Props extends StatsLoadProps {
  /** Class names merged into the root element. */
  className?: string
  /**
   * ISO 4217 code of the currency used to format money values. Defaults to
   * `BRL`.
   */
  currency?: string
  /** Overrides for the block texts; keys left out keep the pt-BR defaults. */
  labels?: Stats8LabelsOverride
  /** BCP 47 locale used to format numbers and dates. Defaults to `pt-BR`. */
  locale?: string
  /**
   * The statement summary: balances and flows in cents, the period dates, and
   * either one account or the aggregate of all accounts.
   */
  summary: Stats8Summary
}
