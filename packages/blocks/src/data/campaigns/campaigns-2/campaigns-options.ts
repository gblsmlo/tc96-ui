import type { MetaCampaignStatus, MetaPlatform } from './types'

/** The statuses a campaign can have; the other ones belong to its ad sets and ads. */
export const metaCampaignStatuses = [
  'active',
  'paused',
  'in-process',
  'with-issues',
  'archived',
] as const satisfies readonly MetaCampaignStatus[]

export const metaPlatforms: readonly MetaPlatform[] = [
  'facebook',
  'instagram',
  'messenger',
  'whatsapp',
  'threads',
  'audience-network',
]
