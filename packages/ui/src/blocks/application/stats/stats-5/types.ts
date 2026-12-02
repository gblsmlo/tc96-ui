import type { StatsLoadLabels, StatsLoadProps } from '../shared/types'
export type Stats5Format = 'currency' | 'number' | 'percent'

export interface Stats5Item {
  format?: Stats5Format
  id: string
  label: string
  lowerIsBetter?: boolean
  trend: number
  value: number
}

export interface Stats5Labels extends StatsLoadLabels {
  down: string
  flat: string
  title: string
  up: string
}

export interface Stats5Props extends StatsLoadProps {
  /** Class names merged into the root element. */
  className?: string
  /**
   * ISO 4217 code of the currency used to format money values. Defaults to
   * `BRL`.
   */
  currency?: string
  /** The metrics shown side by side, in order. */
  items: Stats5Item[]
  /** Overrides for the block texts; keys left out keep the pt-BR defaults. */
  labels?: Partial<Stats5Labels>
  /** BCP 47 locale used to format numbers and dates. Defaults to `pt-BR`. */
  locale?: string
}
