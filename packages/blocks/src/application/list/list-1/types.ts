import type { ReactNode } from 'react'
import type { ListLoadLabels, ListLoadProps } from '../shared/types'

export type List1MetricKind = 'currency' | 'number' | 'percent'

export interface List1Metric {
  change?: number
  description?: string
  icon?: ReactNode
  id: string
  kind?: List1MetricKind
  name: string
  value: number
}

export interface List1Labels extends ListLoadLabels {
  emptyDescription: string
  emptyTitle: string
  title: string
  trend: { down: string; flat: string; up: string }
}

export interface List1Props extends ListLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** ISO 4217 code of the amounts; defaults to `BRL`. */
  currency?: string
  /** Overrides any of the block texts. */
  labels?: Partial<List1Labels>
  /** BCP 47 locale of the amounts and dates; defaults to `pt-BR`. */
  locale?: string
  /** Metrics in display order; an empty list renders the empty state. Each carries a value, an optional `kind` and an optional `change` that adds a trend badge. */
  metrics: List1Metric[]
}
