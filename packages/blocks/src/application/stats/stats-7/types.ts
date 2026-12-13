import type { StatsLoadLabels, StatsLoadProps } from '../shared/types'

export type Stats7ValueKind = 'currency' | 'number' | 'percent'

export interface Stats7Metric {
  caption?: string
  id: string
  kind?: Stats7ValueKind
  label: string
  points: number[]
  value: number
}

export interface Stats7Labels extends StatsLoadLabels {
  emptyDescription: string
  emptyTitle: string
  title: string
}

export interface Stats7Props extends StatsLoadProps {
  /** Class names merged into the root element. */
  className?: string
  /**
   * ISO 4217 code of the currency used to format money values. Defaults to
   * `BRL`.
   */
  currency?: string
  /** Overrides for the block texts; keys left out keep the pt-BR defaults. */
  labels?: Partial<Stats7Labels>
  /** BCP 47 locale used to format numbers and dates. Defaults to `pt-BR`. */
  locale?: string
  /** The metrics shown, in order, each with its sparkline points. */
  metrics: Stats7Metric[]
}
