import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'
import type { MonthNavLabels } from '../shared/month-parts'

export interface FinanceWidget18Day {
  amount: number
  date: string
}

export interface FinanceWidget18Labels
  extends WidgetLoadLabels, MonthNavLabels {
  days: string
  empty: ReactNode
  net: ReactNode
}

export interface FinanceWidget18Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  days: readonly FinanceWidget18Day[]
  format?: AmountFormatOptions
  labels?: Partial<FinanceWidget18Labels>
  month: string
  onMonthChange?: (month: string) => void
  showNet?: boolean
  title: ReactNode
  weekStartsOn?: 0 | 1
}
