import type { Campaign } from '@tc96/blocks/data/campaigns/campaigns-1'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { campaigns1DefinitionPtBr } from './campaigns-1-definition-texts.ts'
import { campaigns } from './campaigns.ts'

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
}
