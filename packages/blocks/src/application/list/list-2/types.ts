import type { ReactNode } from 'react'
import type { ListLoadLabels, ListLoadProps } from '../shared/types'

export type List2Range = '7d' | '30d' | '12m'

export interface List2Entry {
  amount: number
  icon?: ReactNode
  id: string
  name: string
  share: number
}

export interface List2Labels extends ListLoadLabels {
  emptyDescription: string
  emptyTitle: string
  range: string
  ranges: Record<List2Range, string>
  rank: (position: number) => string
  title: string
}

export interface List2Props extends ListLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** ISO 4217 code of the amounts; defaults to `BRL`. */
  currency?: string
  /** Ranked rows in display order, each with an amount and its share of the total; an empty list renders the empty state. */
  entries: List2Entry[]
  /** Overrides any of the block texts. */
  labels?: Partial<List2Labels>
  /** BCP 47 locale of the amounts and dates; defaults to `pt-BR`. */
  locale?: string
  /** Called with the range the user picked; the app refetches. */
  onRangeChange?: (range: List2Range) => void
  /** Selected range of the select. */
  range: List2Range
  /** Ranges the select offers; defaults to 7d, 30d and 12m. */
  ranges?: List2Range[]
}
