import type { AmountFormatOptions } from '@tc96/core/helpers/format'
import type { ReactNode } from 'react'
import type { StatsLabels, StatsProps } from '../../shared/types'

export interface AgentsStats1Attention {
  approvals: number
  questions: number
  waitingSince?: string
}

export interface AgentsStats1Runs {
  history?: readonly number[]
  running: number
  today: number
}

export interface AgentsStats1SuccessDay {
  date: string
  failed: number
  succeeded: number
}

export interface AgentsStats1Success {
  days: readonly AgentsStats1SuccessDay[]
  target: number
}

export interface AgentsStats1Cost {
  budget?: number
  spent: number
}

export interface AgentsStats1Summary {
  attention: AgentsStats1Attention
  cost: AgentsStats1Cost
  runs: AgentsStats1Runs
  success: AgentsStats1Success
  today: string
}

export interface AgentsStats1Labels extends StatsLabels {
  approvals: ReactNode
  attention: ReactNode
  budget: (amount: string) => ReactNode
  budgetUsed: string
  cost: ReactNode
  failed: (count: number) => ReactNode
  noRuns: string
  questions: ReactNode
  running: ReactNode
  runs: ReactNode
  success: ReactNode
  waitingSince: (time: string) => ReactNode
}

export interface AgentsStats1Props extends StatsProps {
  format?: AmountFormatOptions
  labels?: Partial<AgentsStats1Labels>
  now?: Date
  summary?: AgentsStats1Summary
}
