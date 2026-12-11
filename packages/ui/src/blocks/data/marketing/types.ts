export type MarketingChannel =
  | 'display'
  | 'email'
  | 'search'
  | 'social'
  | 'video'

export type MarketingStatus = 'active' | 'ended' | 'learning' | 'paused'

export type MarketingDeltaDirection = 'down' | 'flat' | 'up'

export interface MarketingCampaign {
  budget: number
  channel: MarketingChannel
  conversions: number
  conversionsDelta: number
  country: string
  cpa: number
  cpaDelta: number
  id: string
  name: string
  newBuyers: number
  objective: string
  /** The row opens the campaign (reports `open`) only when `true`. */
  openable?: boolean
  roas: number
  roasTarget: number
  spend: number
  status: MarketingStatus
  trend: readonly number[]
}

export interface MarketingFormat {
  /** A signed ratio of change as a percentage, one decimal at most. */
  readonly delta: (ratio: number) => string
  /** An amount in the currency of the screen. */
  readonly money: (amount: number, fractionDigits?: number) => string
  readonly number: (amount: number, fractionDigits?: number) => string
  readonly percent: (ratio: number) => string
}

export interface MarketingPartsOptions {
  /** Number formats of the cells; `Marketing` builds them from `currency` and `locale`. */
  readonly format: MarketingFormat
  /** The search text the search field shows; without it the toolbar has no search field. */
  readonly search?: string
}
