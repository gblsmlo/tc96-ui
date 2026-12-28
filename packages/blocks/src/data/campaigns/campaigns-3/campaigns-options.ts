import type {
  MarketingCampaignObjective,
  MarketingCampaignPlatform,
  MarketingCampaignStatus,
} from './types'

export const marketingCampaignStatuses: readonly MarketingCampaignStatus[] = [
  'draft',
  'active',
  'paused',
  'ended',
  'archived',
]

export const marketingCampaignPlatforms: readonly MarketingCampaignPlatform[] =
  ['meta', 'google_ads', 'tiktok', 'other']

export const marketingCampaignObjectives: readonly MarketingCampaignObjective[] =
  ['awareness', 'traffic', 'engagement', 'leads', 'sales', 'app_promotion']
