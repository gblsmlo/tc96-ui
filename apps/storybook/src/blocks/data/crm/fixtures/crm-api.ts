import type {
  CrmContactsRecord,
  CrmContactsRelated,
} from '@tc96/blocks/data/crm/crm-1'
import type { CrmLead } from '@tc96/blocks/data/crm/crm-2'
import { crmLeadsOrigins } from '@tc96/blocks/data/crm/crm-2/crm-2-options'
import type {
  CollectionResource,
  CollectionScreenAction,
} from '../../shared/collection-resource.ts'
import { contactLead, contactStages, contacts } from './crm-1-contacts.ts'
import { crm1DefinitionPtBr } from './crm-1-definition-texts.ts'
import { crm2DefinitionPtBr } from './crm-2-definition-texts.ts'
import {
  leadSavedViews,
  leads,
  owners,
  savedViews,
  stages,
  stageValuesOf,
} from './crm.ts'

const kindOfView: Readonly<Record<string, CrmContactsRecord['kind']>> = {
  companies: 'company',
  people: 'person',
}

interface WithRelatedCounts {
  readonly id: string
  readonly relatedCounts: CrmContactsRecord['relatedCounts']
}

/** One more task, comment or document in the record the `createRelated` event names. */
const createRelated = <TRecord extends WithRelatedCounts>(
  records: readonly TRecord[],
  { event, payload }: Pick<CollectionScreenAction, 'event' | 'payload'>,
) => {
  if (event !== 'createRelated') return undefined
  const { id, kind } = payload as CrmContactsRelated
  return records.map((record) => {
    if (id !== record.id) return record
    const { relatedCounts } = record
    return {
      ...record,
      relatedCounts: { ...relatedCounts, [kind]: relatedCounts[kind] + 1 },
    }
  })
}

export const contactsResource: CollectionResource<CrmContactsRecord> = {
  countedViews: ['all', 'companies', 'people'],
  definition: crm1DefinitionPtBr,
  events: ['createRelated'],
  fields: { created: 'id', lead: contactLead, tags: 'tagIds' },
  groups: { stage: contactStages.map(({ id }) => id) },
  inView: ({ kind }, { view }) => view === null || kind === kindOfView[view],
  path: '/api/crm/contacts',
  records: contacts,
  reduce: createRelated,
  views: savedViews,
}

export const leadsResource: CollectionResource<CrmLead> = {
  countedViews: ['all'],
  definition: crm2DefinitionPtBr,
  events: ['createRelated'],
  fields: {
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
