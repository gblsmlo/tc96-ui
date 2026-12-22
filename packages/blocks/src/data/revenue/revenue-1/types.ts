import type {
  DataGridCondition,
  DataGridConditionOperator,
} from '@tc96/patterns/data-grid/lib/data-grid-conditions'
import type { RevenueFormat, RevenuePerson } from '../shared/types'

export type RevenueRenewalsSegment = 'enterprise' | 'mid-market' | 'scale'

export type RevenueRenewalsStage =
  'commercial-review' | 'legal-review' | 'preparing' | 'signed'

export type RevenueRenewalsRisk = 'critical' | 'high' | 'low' | 'medium'

export type RevenueRenewalsHealth = 'at-risk' | 'healthy' | 'watchlist'

export type RevenueRenewalsUrgency = 'later' | 'overdue' | 'soon'

export type RevenueRenewalsPerson = RevenuePerson

export type RevenueRenewalsCondition = DataGridCondition

export type RevenueRenewalsConditionOperator = DataGridConditionOperator

export interface RevenueRenewalsAccount {
  logoUrl?: string
  name: string
  segment: RevenueRenewalsSegment
}

export interface RevenueRenewal {
  account: RevenueRenewalsAccount
  arr: number
  dueInDays: number
  health: number
  id: string
  /** The row opens the renewal (reports `open`) only when `true`. */
  openable?: boolean
  owner: RevenueRenewalsPerson
  renewalDate: string
  risk: RevenueRenewalsRisk
  stage: RevenueRenewalsStage
  upside: number
}

/** A renewal as `revenue1Definition` lists it: `name` repeats the account name, the label of the row. */
export interface RevenueRenewalsRow extends RevenueRenewal {
  readonly name: string
}

export interface RevenueRenewalsPartsOptions {
  /** Number and date formats of the cells; `Revenue1` builds them from `currency` and `locale`. */
  readonly format: RevenueFormat
  /** The filter conditions the chips show; without it there are no chips. */
  readonly conditions?: readonly RevenueRenewalsCondition[]
  /** The options of the Responsável condition. */
  readonly owners: readonly RevenueRenewalsPerson[]
}
