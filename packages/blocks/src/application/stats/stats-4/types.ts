import type { StatsLoadLabels, StatsLoadProps } from '../shared/types'
export type Stats4Range = '7d' | '30d' | '90d'

export interface Stats4Source {
  colorClassName: string
  id: string
  name: string
  value: number
}

export interface Stats4Labels extends StatsLoadLabels {
  goal: (goal: string) => string
  goalProgress: (total: string, goal: string, percent: string) => string
  range: string
  ranges: Record<Stats4Range, string>
  sources: string
  sourcesBar: string
  title: string
  total: (range: string) => string
}

export interface Stats4Props extends StatsLoadProps {
  /** Class names merged into the root element. */
  className?: string
  /** Goal the total is measured against; the progress is capped at 100%. */
  goal: number
  /** Overrides for the block texts; keys left out keep the pt-BR defaults. */
  labels?: Partial<Stats4Labels>
  /** BCP 47 locale used to format numbers and dates. Defaults to `pt-BR`. */
  locale?: string
  /** Called with the new range when the select changes. */
  onRangeChange?: (range: Stats4Range) => void
  /** The selected range. */
  range: Stats4Range
  /** The ranges offered in the select. Defaults to 7, 30 and 90 days. */
  ranges?: Stats4Range[]
  /** The lead sources, in order, each with its value and bar color classes. */
  sources: Stats4Source[]
  /** Total leads in the selected range. */
  total: number
}
