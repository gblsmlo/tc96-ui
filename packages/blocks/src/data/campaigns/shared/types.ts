export type CampaignObjective =
  'app-promotion' | 'awareness' | 'engagement' | 'leads' | 'sales' | 'traffic'

export interface CampaignFormat {
  /** A signed ratio of change as a percentage, one decimal at most. */
  readonly delta: (ratio: number) => string
  /** An amount in the currency of the screen. */
  readonly money: (amount: number, fractionDigits?: number) => string
  readonly number: (amount: number, fractionDigits?: number) => string
  readonly percent: (ratio: number, fractionDigits?: number) => string
}

export interface CampaignPartsOptions {
  /** Number formats of the cells; the block builds them from `currency` and `locale`. */
  readonly format: CampaignFormat
}
