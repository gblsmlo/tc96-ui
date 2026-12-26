import type { CampaignObjective } from '../shared/types'

/** The level of a record in the structure of an ad account. */
export type MetaCampaignLevel = 'campaign' | 'ad-set' | 'ad'

/** The `effective_status` of a record. A paused parent gives its children `campaign-paused` or `ad-set-paused`; the review states belong to an ad. */
export type MetaCampaignStatus =
  | 'active'
  | 'ad-set-paused'
  | 'archived'
  | 'campaign-paused'
  | 'disapproved'
  | 'in-process'
  | 'paused'
  | 'pending-billing-info'
  | 'pending-review'
  | 'preapproved'
  | 'with-issues'

/** The `status` of `learning_stage_info`, which only an active ad set has. */
export type MetaLearningStage = 'fail' | 'learning' | 'success'

/** The `publisher_platforms` of an ad set: where its ads are shown. */
export type MetaPlatform =
  | 'audience-network'
  | 'facebook'
  | 'instagram'
  | 'messenger'
  | 'threads'
  | 'whatsapp'

/** The `destination_type` of an ad set: where a click leads. */
export type MetaDestination =
  'app' | 'instagram-direct' | 'messenger' | 'on-ad' | 'website' | 'whatsapp'

export interface MetaCampaignBudget {
  amount: number
  period: 'daily' | 'lifetime'
}

export interface MetaCampaign {
  /** The spend over the budget the record draws from, as a ratio. The consumer sends it, because a daily budget depends on the days of the period. */
  budgetShare?: number
  /** On the campaign or on its ad sets, never on both. */
  budget?: MetaCampaignBudget
  /** The ad sets of a campaign, or the ads of an ad set. */
  children?: readonly MetaCampaign[]
  /** Left out when the record has no result yet. */
  costPerResult?: number
  /** The change against the previous period, as a ratio; left out when there is none. */
  costPerResultDelta?: number
  /** Of an ad set. */
  destination?: MetaDestination
  id: string
  impressions: number
  /** Of an ad set. */
  learning?: MetaLearningStage
  level: MetaCampaignLevel
  name: string
  /** The share of buyers in the `new` segment of `user_segment_key`, as a ratio; left out when the record sells nothing. */
  newBuyers?: number
  /** Of a campaign. */
  objective?: CampaignObjective
  /** The row opens the record (reports `open`) only when `true`. */
  openable?: boolean
  /** Of an ad set; left out when it runs on every platform. */
  platforms?: readonly MetaPlatform[]
  reach: number
  results: number
  /** The change against the previous period, as a ratio; left out when there is none. */
  resultsDelta?: number
  roas?: number
  /** The ROAS to reach; without it the cell has no bar. */
  roasTarget?: number
  spend: number
  status: MetaCampaignStatus
}
