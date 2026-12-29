import type { ReactNode } from 'react'
import type { StatsLabels, StatsProps } from '../../shared/types'

export interface LegalStats1DeadlineDay {
  count: number
  date: string
}

export interface LegalStats1Deadlines {
  days: readonly LegalStats1DeadlineDay[]
  overdue: number
}

export interface LegalStats1Publications {
  arrivedToday: number
  late: number
  waiting: number
}

export interface LegalStats1Hearing {
  place: ReactNode
  startsAt: string
}

export interface LegalStats1Hearings {
  count: number
  next?: LegalStats1Hearing
}

export interface LegalStats1Cases {
  active: number
  withoutNextAction: number
}

export interface LegalStats1Summary {
  cases: LegalStats1Cases
  deadlines: LegalStats1Deadlines
  hearings: LegalStats1Hearings
  publications: LegalStats1Publications
  today: string
}

export interface LegalStats1Labels extends StatsLabels {
  arrivedToday: ReactNode
  cases: ReactNode
  deadlines: (days: number) => ReactNode
  hearings: ReactNode
  late: (count: number) => ReactNode
  nextHearing: ReactNode
  noHearing: ReactNode
  overdue: (count: number) => ReactNode
  publications: ReactNode
  waiting: ReactNode
  withNextAction: string
  withoutNextAction: ReactNode
}

export interface LegalStats1Props extends StatsProps {
  labels?: Partial<LegalStats1Labels>
  locale?: string
  summary?: LegalStats1Summary
  timeZone?: string
}
