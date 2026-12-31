import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
  WidgetProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'
import type { MonthNavLabels } from '../shared/month-parts'

export interface FinanceWidget19Category {
  color?: string
  id: string
  label: string
}

export interface FinanceWidget19Bill {
  amount: number
  categoryId: string
  date: string
  id: string
  name: string
}

export interface FinanceWidget19Transaction {
  /** What was spent, as a positive number. */
  amount: number
  categoryId: string
  date: string
  id: string
  name: string
}

export type FinanceWidget19Display = 'bills' | 'dots'

export interface FinanceWidget19Labels
  extends WidgetLoadLabels, MonthNavLabels {
  categories: string
  empty: ReactNode
  total: ReactNode
  transactions: string
}

export interface FinanceWidget19Props
  extends
    Omit<ComponentProps<'div'>, 'children' | 'title'>,
    Pick<WidgetProps, 'actions' | 'actionsLabel' | 'onActionSelect'>,
    WidgetLoadProps {
  bills: readonly FinanceWidget19Bill[]
  categories: readonly FinanceWidget19Category[]
  display?: FinanceWidget19Display
  /** Control at the end of the header, before the menu of `actions`, such as a filter menu. The app sends the bills and transactions already filtered. */
  filter?: ReactNode
  format?: AmountFormatOptions
  labels?: Partial<FinanceWidget19Labels>
  month: string
  onMonthChange?: (month: string) => void
  showTotal?: boolean
  /** Names the card for a screen reader; the month is the visible title. */
  title: ReactNode
  /** What was spent besides the bills: a neutral dot on its day, added to the totals. */
  transactions?: readonly FinanceWidget19Transaction[]
  weekStartsOn?: 0 | 1
}
