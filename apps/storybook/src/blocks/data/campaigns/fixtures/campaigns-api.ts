import type { Campaign } from '@tc96/blocks/data/campaigns/campaigns-1'
import {
  type MetaCampaign,
  type MetaCampaignStatus,
  metaCampaignStatuses,
  metaPlatforms,
} from '@tc96/blocks/data/campaigns/campaigns-2'
import type { MarketingCampaign } from '@tc96/blocks/data/campaigns/campaigns-3'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { campaigns1DefinitionPtBr } from './campaigns-1-definition-texts.ts'
import { campaigns2DefinitionPtBr } from './campaigns-2-definition-texts.ts'
import { campaigns3DefinitionPtBr } from './campaigns-3-definition-texts.ts'
import {
  marketingCampaigns,
  marketingCampaignSavedViews,
} from './campaigns-3.ts'
import { metaCampaigns, metaCampaignSavedViews } from './campaigns-2.ts'
import { campaignSavedViews, campaigns } from './campaigns.ts'

export const campaignsResource: CollectionResource<Campaign> = {
  definition: campaigns1DefinitionPtBr,
  fields: { campaign: 'name' },
  path: '/api/campaigns',
  records: campaigns,
  reduce: (records, { action, ids }) =>
    action === 'pause'
      ? records.map((campaign) =>
          ids?.includes(campaign.id)
            ? { ...campaign, status: 'paused' }
            : campaign,
        )
      : undefined,
  views: campaignSavedViews,
}

/** A campaign with a new status, and what that does to its ad sets and ads: pausing it holds the active ones, and activating it releases them. */
const withStatus = (
  campaign: MetaCampaign,
  status: MetaCampaignStatus,
): MetaCampaign => {
  const [from, to]: MetaCampaignStatus[] =
    status === 'active'
      ? ['campaign-paused', 'active']
      : ['active', 'campaign-paused']
  const held = (record: MetaCampaign): MetaCampaign => ({
    ...record,
    children: record.children?.map(held),
    status: record.status === from ? to : record.status,
  })
  const cascades = status === 'active' || status === 'paused'
  return {
    ...campaign,
    children: cascades ? campaign.children?.map(held) : campaign.children,
    status,
  }
}

export const metaCampaignsResource: CollectionResource<MetaCampaign> = {
  definition: campaigns2DefinitionPtBr,
  fields: {
    platform: ({ children = [] }) =>
      children.flatMap(({ platforms = metaPlatforms }) => platforms),
  },
  path: '/api/campaigns-2',
  records: metaCampaigns,
  reduce: (records, { action, groupBy, id, ids, to, type }) => {
    const change = (changed: readonly string[], status: MetaCampaignStatus) =>
      records.map((campaign) =>
        changed.includes(campaign.id) ? withStatus(campaign, status) : campaign,
      )
    if (action === 'pause') return change(ids ?? [], 'paused')
    const status = metaCampaignStatuses.find((option) => option === to)
    return type === 'move' && groupBy === 'status' && id && status
      ? change([id], status)
      : undefined
  },
  views: metaCampaignSavedViews,
}

const bulkStatus: Readonly<Record<string, MarketingCampaign['status']>> = {
  archive: 'archived',
  pause: 'paused',
}

export const marketingCampaignsResource: CollectionResource<MarketingCampaign> =
  {
    definition: campaigns3DefinitionPtBr,
    fields: { campaign: 'name', period: 'startAt' },
    path: '/api/campaigns-3',
    records: marketingCampaigns,
    reduce: (records, { action, ids }) => {
      const status = action ? bulkStatus[action] : undefined
      return status
        ? records.map((campaign) =>
            ids?.includes(campaign.id) ? { ...campaign, status } : campaign,
          )
        : undefined
    },
    views: marketingCampaignSavedViews,
  }
