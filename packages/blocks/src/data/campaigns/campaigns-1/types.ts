export type CampaignChannel =
  'display' | 'email' | 'search' | 'social' | 'video'

export type CampaignStatus = 'active' | 'ended' | 'learning' | 'paused'

export type CampaignDeltaDirection = 'down' | 'flat' | 'up'

export interface Campaign {
  budget: number
  channel: CampaignChannel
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
  status: CampaignStatus
  trend: readonly number[]
}

export interface CampaignFormat {
  /** A signed ratio of change as a percentage, one decimal at most. */
  readonly delta: (ratio: number) => string
  /** An amount in the currency of the screen. */
  readonly money: (amount: number, fractionDigits?: number) => string
  readonly number: (amount: number, fractionDigits?: number) => string
  readonly percent: (ratio: number) => string
}

export interface CampaignPartsOptions {
  /** Number formats of the cells; `Campaigns1` builds them from `currency` and `locale`. */
  readonly format: CampaignFormat
  /** The search text the search field shows; without it the toolbar has no search field. */
  readonly search?: string
}
