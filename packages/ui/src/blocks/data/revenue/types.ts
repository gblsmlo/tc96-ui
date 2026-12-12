import type {
  DataGridCondition,
  DataGridConditionOperator,
} from '@tc96/ui/patterns/data-grid/lib/data-grid-conditions'

export type RevenueRenewalsSegment = 'enterprise' | 'mid-market' | 'scale'

export type RevenueRenewalsStage =
  | 'commercial-review'
  | 'legal-review'
  | 'preparing'
  | 'signed'

export type RevenueRenewalsRisk = 'critical' | 'high' | 'low' | 'medium'

export type RevenueRenewalsHealth = 'at-risk' | 'healthy' | 'watchlist'

export type RevenueRenewalsUrgency = 'later' | 'overdue' | 'soon'

export interface RevenuePerson {
  id: string
  imageUrl?: string
  label: string
}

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

/** A renewal as `revenueRenewalsDefinition` lists it: `name` repeats the account name, the label of the row. */
export interface RevenueRenewalsRow extends RevenueRenewal {
  readonly name: string
}

export type RevenueRegionsHealth = 'atRisk' | 'healthy' | 'watch'

export type RevenueRegionsPerson = RevenuePerson

export interface RevenueRegion {
  description: string
  id: string
  label: string
}

export interface RevenueRegionsAccount {
  arr: number
  health: RevenueRegionsHealth
  id: string
  name: string
  nrr: number
  /** The row opens the account (reports `open`) only when `true`. */
  openable?: boolean
  owner: RevenueRegionsPerson
  regionId: string
  renewal: string
}

export interface RevenueFormat {
  /** An amount in the currency of the screen, with no decimals. */
  readonly money: (amount: number) => string
  /** A ratio as a whole percentage. */
  readonly percent: (ratio: number) => string
  /** A calendar day (`YYYY-MM-DD`) as a date. */
  readonly date: (day: string) => string
}

export interface RevenueRenewalsPartsOptions {
  /** Number and date formats of the cells; `Revenue` builds them from `currency` and `locale`. */
  readonly format: RevenueFormat
  /** The filter conditions the chips show; without it there are no chips. */
  readonly conditions?: readonly RevenueRenewalsCondition[]
  /** The options of the Responsável condition. */
  readonly owners: readonly RevenueRenewalsPerson[]
}

export interface RevenueRegionsPartsOptions {
  /** Number and date formats of the cells; `Revenue` builds them from `currency` and `locale`. */
  readonly format: RevenueFormat
  /** The regions, whose description the group row shows under Responsável. */
  readonly regions: readonly RevenueRegion[]
  /** The search text; without it the toolbar has no search field. */
  readonly search?: string
  /** Draws Exportar, which reports the `export` event. */
  readonly exportable: boolean
  /** Draws Expandir tudo or Recolher tudo, which reports the `collapseGroups` event. */
  readonly collapsible: boolean
}
