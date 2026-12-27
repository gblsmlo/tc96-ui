import type { CrmContactsRecord } from '@tc96/blocks/data/crm/crm-1'
import type { CrmLead, CrmLeadsRelatedKind } from '@tc96/blocks/data/crm/crm-2'
import { crmLeadsOrigins } from '@tc96/blocks/data/crm/crm-2/crm-2-options'
import type { CrmCompaniesRecord } from '@tc96/blocks/data/crm/crm-4'
import type {
  CollectionResource,
  CollectionScreenAction,
} from '../../shared/collection-resource.ts'
import { crm1DefinitionPtBr } from './crm-1-definition-texts.ts'
import { crm2DefinitionPtBr } from './crm-2-definition-texts.ts'
import { crm4DefinitionPtBr } from './crm-4-definition-texts.ts'
import { companies } from './crm-companies.ts'
import { people, personLead } from './crm-people.ts'
import {
  leadSavedViews,
  leads,
  owners,
  savedViews,
  stages,
  stageValuesOf,
} from './crm.ts'

/** One more task, comment or document in the record the `createRelated` event names. */
const createRelated = (
  records: readonly CrmLead[],
  { event, payload }: Pick<CollectionScreenAction, 'event' | 'payload'>,
) => {
  if (event !== 'createRelated') return undefined
  const { id, kind } = payload as { id: string; kind: CrmLeadsRelatedKind }
  return records.map((record) => {
    if (id !== record.id) return record
    const { relatedCounts } = record
    return {
      ...record,
      relatedCounts: { ...relatedCounts, [kind]: relatedCounts[kind] + 1 },
    }
  })
}

export const peopleResource: CollectionResource<CrmContactsRecord> = {
  countedViews: ['all'],
  definition: crm1DefinitionPtBr,
  fields: { created: 'id', lead: personLead, tags: 'tagIds' },
  path: '/api/crm/people',
  records: people,
  views: savedViews,
}

export const companiesResource: CollectionResource<CrmCompaniesRecord> = {
  countedViews: ['all'],
  definition: crm4DefinitionPtBr,
  fields: {
    created: 'id',
    owner: 'ownerId',
    sector: 'sectorId',
    tags: 'tagIds',
  },
  path: '/api/crm/companies',
  records: companies,
  views: savedViews,
}

export const leadsResource: CollectionResource<CrmLead> = {
  countedViews: ['all'],
  definition: crm2DefinitionPtBr,
  events: ['createRelated'],
  fields: {
    'close-date': 'closeDate',
    created: 'id',
    'next-action': 'nextActionAt',
    tags: 'tagIds',
    updated: 'id',
    value: 'valueCents',
  },
  groups: {
    origin: crmLeadsOrigins,
    owner: owners.map(({ id }) => id),
    stage: stages.map(({ id }) => id),
  },
  inView: ({ status }, { filters }) =>
    status === 'open' || Boolean(filters.archived),
  path: '/api/crm/leads',
  propsOf: (_records, found) => ({ stageValues: stageValuesOf(found) }),
  records: leads,
  reduce: createRelated,
  views: leadSavedViews,
}
