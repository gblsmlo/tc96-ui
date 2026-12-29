import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type {
  WidgetLoadLabels,
  WidgetLoadProps,
} from '@tc96/patterns/widgets/shared/widget'
import type { ComponentProps, ReactNode } from 'react'

export interface FinanceStats1Cash {
  balance: number
  change?: number
  history?: readonly number[]
}

export interface FinanceStats1Receivables {
  overdue: number
  total: number
}

export interface FinanceStats1PayableDay {
  amount: number
  date: string
}

export interface FinanceStats1Payables {
  days: readonly FinanceStats1PayableDay[]
  today: string
}

export interface FinanceStats1Result {
  expenses: number
  income: number
}

export interface FinanceStats1Summary {
  cash: FinanceStats1Cash
  payables: FinanceStats1Payables
  receivables: FinanceStats1Receivables
  result: FinanceStats1Result
}

export interface FinanceStats1Labels extends WidgetLoadLabels {
  cash: ReactNode
  cashChange: ReactNode
  dueToday: ReactNode
  empty: ReactNode
  expenses: ReactNode
  income: ReactNode
  overdue: ReactNode
  payables: (days: number) => ReactNode
  receivables: ReactNode
  result: ReactNode
  title: string
  trend: TrendIndicatorLabels
}

export interface FinanceStats1Props
  extends Omit<ComponentProps<'div'>, 'children' | 'title'>, WidgetLoadProps {
  format?: AmountFormatOptions
  labels?: Partial<FinanceStats1Labels>
  summary?: FinanceStats1Summary
}
