import type { StatsLoadLabels, StatsLoadProps } from '../shared/types'
export type Stats6Period = 'day' | 'week' | 'month' | 'year'

export interface Stats6Sleeve {
  amount: number
  delta: number
  id: string
  name: string
  share: number
}

export interface Stats6Labels extends StatsLoadLabels {
  period: string
  periods: Record<Stats6Period, string>
  share: string
  title: string
}

export interface Stats6Props extends StatsLoadProps {
  /** Class names merged into the root element. */
  className?: string
  /**
   * ISO 4217 code of the currency used to format money values. Defaults to
   * `BRL`.
   */
  currency?: string
  /** Overrides for the block texts; keys left out keep the pt-BR defaults. */
  labels?: Partial<Stats6Labels>
  /** BCP 47 locale used to format numbers and dates. Defaults to `pt-BR`. */
  locale?: string
  /** Called with the new period when a tab is chosen. */
  onPeriodChange?: (period: Stats6Period) => void
  /** The selected period. */
  period: Stats6Period
  /** The periods offered as tabs. Defaults to day, week, month and year. */
  periods?: Stats6Period[]
  /** The portfolio sleeves for the selected period. */
  sleeves: Stats6Sleeve[]
}
