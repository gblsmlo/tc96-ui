import type { ReactNode } from 'react'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget-frame'

export type RevenueWidget1Range = '7d' | '30d' | '12m'

export interface RevenueWidget1Entry {
  amount: number
  icon?: ReactNode
  id: string
  name: string
  share: number
}

export interface RevenueWidget1Labels extends WidgetLoadLabels {
  emptyDescription: string
  emptyTitle: string
  range: string
  ranges: Record<RevenueWidget1Range, string>
  rank: (position: number) => string
  title: string
}

export interface RevenueWidget1Props extends WidgetLoadProps {
  /** Extra classes merged into the root element. */
  className?: string
  /** ISO 4217 code of the amounts; defaults to `BRL`. */
  currency?: string
  /** Ranked rows in display order, each with an amount and its share of the total; an empty list renders the empty state. */
  entries: RevenueWidget1Entry[]
  /** Overrides any of the block texts. */
  labels?: Partial<RevenueWidget1Labels>
  /** BCP 47 locale of the amounts and dates; defaults to `en-US`. */
  locale?: string
  /** Called with the range the user picked; the app refetches. */
  onRangeChange?: (range: RevenueWidget1Range) => void
  /** Selected range of the select. */
  range: RevenueWidget1Range
  /** Ranges the select offers; defaults to 7d, 30d and 12m. */
  ranges?: RevenueWidget1Range[]
}
