import type { ReactNode } from 'react'
import type { ListLoadLabels, ListLoadProps } from '../shared/types'

export type List3Period = 'week' | 'month' | 'year'

export interface List3Transaction {
  amount: number
  date: string
  description: string
  icon?: ReactNode
  id: string
}

export interface List3Labels extends ListLoadLabels {
  credit: string
  debit: string
  emptyDescription: string
  emptyTitle: string
  period: string
  periods: Record<List3Period, string>
  title: string
}

export interface List3Props extends ListLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** ISO 4217 code of the amounts; defaults to `BRL`. */
  currency?: string
  /** Overrides any of the block texts. */
  labels?: Partial<List3Labels>
  /** BCP 47 locale of the amounts and dates; defaults to `pt-BR`. */
  locale?: string
  /** Called with the period the user picked; the app refetches. */
  onPeriodChange?: (period: List3Period) => void
  /** Selected period of the tabs. */
  period: List3Period
  /** Periods the tabs offer; defaults to week, month and year. */
  periods?: List3Period[]
  /** Transactions in display order; a negative amount renders as a debit. An empty list renders the empty state. */
  transactions: List3Transaction[]
}
