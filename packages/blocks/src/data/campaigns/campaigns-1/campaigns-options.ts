import type { CampaignProvider, CampaignStatus } from './types'

export const campaignStatuses: readonly CampaignStatus[] = [
  'active',
  'learning',
  'paused',
  'ended',
]

export const campaignProviders: readonly CampaignProvider[] = [
  'meta',
  'google',
  'tiktok',
]
