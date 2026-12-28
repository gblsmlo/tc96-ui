export type MarketingCampaignPlatform =
  'google_ads' | 'meta' | 'other' | 'tiktok'

export type MarketingCampaignObjective =
  'app_promotion' | 'awareness' | 'engagement' | 'leads' | 'sales' | 'traffic'

export type MarketingCampaignStatus =
  'active' | 'archived' | 'draft' | 'ended' | 'paused'

export interface MarketingCampaignBudget {
  /** In integer cents of the currency of the screen. */
  amountCents: number
  period: 'daily' | 'lifetime'
}

export interface MarketingCampaign {
  /** `null` when the campaign has no budget of its own. */
  budget: MarketingCampaignBudget | null
  /** The short stable text the tracking links carry. */
  code: string
  /** How many of its leads signed a contract. */
  contracts: number
  /** Calendar day, as `YYYY-MM-DD`; `null` while no end is set. */
  endAt: string | null
  id: string
  leads: number
  name: string
  objective: MarketingCampaignObjective
  /** The row opens the campaign (reports `open`) only when `true`. */
  openable?: boolean
  platform: MarketingCampaignPlatform
  /** Calendar day, as `YYYY-MM-DD`. */
  startAt: string
  status: MarketingCampaignStatus
}
