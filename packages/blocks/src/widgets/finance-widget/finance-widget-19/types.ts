import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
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

export type FinanceWidget19Display = 'bills' | 'dots'

export interface FinanceWidget19Labels
  extends WidgetLoadLabels, MonthNavLabels {
  categories: string
  empty: ReactNode
  total: ReactNode
}

export interface FinanceWidget19Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  bills: readonly FinanceWidget19Bill[]
  categories: readonly FinanceWidget19Category[]
  display?: FinanceWidget19Display
  format?: AmountFormatOptions
  labels?: Partial<FinanceWidget19Labels>
  month: string
  onMonthChange?: (month: string) => void
  showTotal?: boolean
  title: ReactNode
  weekStartsOn?: 0 | 1
}
