import type { RevenueRenewal } from '@tc96/blocks/data/revenue/revenue-1'
import {
  revenueRenewalsRisks,
  revenueRenewalsStages,
} from '@tc96/blocks/data/revenue/revenue-1/revenue-1-options'
import type { RevenueRegionsAccount } from '@tc96/blocks/data/revenue/revenue-2'
import {
  type CollectionResource,
  rankOf,
} from '../../shared/collection-resource.ts'
import { revenue1DefinitionPtBr } from './revenue-1-definition-texts.ts'
import { revenue2DefinitionPtBr } from './revenue-2-definition-texts.ts'
import { accounts, owners, regions, renewals, savedViews } from './revenue.ts'

export const renewalsResource: CollectionResource<RevenueRenewal> = {
  definition: revenue1DefinitionPtBr,
  fields: {
    account: ({ account }) => account.name,
    renewal: 'renewalDate',
    risk: rankOf('risk', revenueRenewalsRisks),
    stage: rankOf('stage', revenueRenewalsStages),
  },
  path: '/api/revenue/renewals',
  records: renewals,
  reduce: (records, { action, choice, ids }) => {
    const owner = owners.find(({ id }) => id === choice)
    const stage = revenueRenewalsStages.find((id) => id === choice)
    if (action !== 'assignOwner' && action !== 'moveStage') return undefined
    return records.map((renewal) =>
      ids?.includes(renewal.id)
        ? {
            ...renewal,
            owner: owner ?? renewal.owner,
            stage: stage ?? renewal.stage,
          }
        : renewal,
    )
  },
  views: savedViews,
}

export const regionsResource: CollectionResource<RevenueRegionsAccount> = {
  definition: revenue2DefinitionPtBr,
  groups: { region: regions.map(({ id }) => id) },
  path: '/api/revenue/accounts',
  records: accounts,
}
