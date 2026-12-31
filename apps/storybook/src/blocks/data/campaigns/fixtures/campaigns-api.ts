import type { Campaign } from '@tc96/blocks/data/campaigns/campaigns-1'
import {
  type MetaCampaign,
  type MetaCampaignStatus,
  metaCampaignStatuses,
  metaPlatforms,
} from '@tc96/blocks/data/campaigns/campaigns-2'
import type { MarketingCampaign } from '@tc96/blocks/data/campaigns/campaigns-3'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import {
  marketingCampaigns,
  marketingCampaignSavedViews,
} from './campaigns-3.ts'
import { metaCampaigns, metaCampaignSavedViews } from './campaigns-2.ts'
import { campaignSavedViews, campaigns } from './campaigns.ts'
import { campaigns1Definition } from '@tc96/blocks/data/campaigns/campaigns-1'
import { withTexts } from '@tc96/core/texts'
import {
  campaigns1Texts,
  campaigns2Texts,
  campaigns3Texts,
} from '@tc96/locales/pt-BR/blocks/data/campaigns'
import { campaigns2Definition } from '@tc96/blocks/data/campaigns/campaigns-2'
import { campaigns3Definition } from '@tc96/blocks/data/campaigns/campaigns-3'

export const campaignsResource: CollectionResource<Campaign> = {
  definition: withTexts(campaigns1Definition, campaigns1Texts),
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
  definition: withTexts(campaigns2Definition, campaigns2Texts),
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
    definition: withTexts(campaigns3Definition, campaigns3Texts),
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
