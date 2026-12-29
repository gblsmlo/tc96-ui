import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { TrendIndicatorLabels } from '@tc96/patterns/widgets/shared/trend-indicator'
import type { ReactNode } from 'react'
import type { StatsLabels, StatsProps } from '../../shared/types'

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

export interface FinanceStats1Labels extends StatsLabels {
  cash: ReactNode
  cashChange: ReactNode
  dueToday: ReactNode
  expenses: ReactNode
  income: ReactNode
  overdue: ReactNode
  payables: (days: number) => ReactNode
  receivables: ReactNode
  result: ReactNode
  trend: TrendIndicatorLabels
}

export interface FinanceStats1Props extends StatsProps {
  format?: AmountFormatOptions
  labels?: Partial<FinanceStats1Labels>
  summary?: FinanceStats1Summary
}
