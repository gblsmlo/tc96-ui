import type { CampaignObjective } from '../shared/types'

export type CampaignProvider = 'google' | 'meta' | 'tiktok'

export type CampaignStatus = 'active' | 'ended' | 'learning' | 'paused'

export type CampaignDeltaDirection = 'down' | 'flat' | 'up'

export interface Campaign {
  budget: number
  costPerResult: number
  costPerResultDelta: number
  /** The average cost of a click. */
  cpc: number
  /** Clicks over impressions, as a ratio. */
  ctr: number
  /** A short text beside the name, shown only when it is set. */
  description?: string
  id: string
  impressions: number
  name: string
  newBuyers: number
  objective: CampaignObjective
  /** The row opens the campaign (reports `open`) only when `true`. */
  openable?: boolean
  provider: CampaignProvider
  results: number
  resultsDelta: number
  roas: number
  roasTarget: number
  spend: number
  status: CampaignStatus
  trend: readonly number[]
}
