import type { StatsLoadLabels, StatsLoadProps } from '../shared/types'
export interface Stats3Item {
  id: string
  label: string
  total: number
  value: number
}

export interface Stats3Labels extends StatsLoadLabels {
  ratio: (value: string, total: string) => string
  title: string
}

export interface Stats3Props extends StatsLoadProps {
  /** Class names merged into the root element. */
  className?: string
  /** The capacity cells, each with its value and total. */
  items: Stats3Item[]
  /** Overrides for the block texts; keys left out keep the pt-BR defaults. */
  labels?: Partial<Stats3Labels>
  /** BCP 47 locale used to format numbers and dates. Defaults to `pt-BR`. */
  locale?: string
  /** Number of segments of each meter. Defaults to 10. */
  segments?: number
}
