import type {
  CrmContactsRecord,
  CrmContactsRelated,
} from '@tc96/blocks/data/crm/crm-1'
import type { CrmLead } from '@tc96/blocks/data/crm/crm-2'
import { crmLeadsOrigins } from '@tc96/blocks/data/crm/crm-2/crm-2-options'
import type { CollectionResource } from '../../shared/collection-resource.ts'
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

export const contactsResource: CollectionResource<CrmContactsRecord> = {
  countedViews: ['all', 'companies', 'people'],
  definition: crm1DefinitionPtBr,
  events: ['createRelated'],
  fields: { created: 'id', lead: contactLead, tags: 'tagIds' },
  groups: { stage: contactStages.map(({ id }) => id) },
  inView: ({ kind }, { view }) => view === null || kind === kindOfView[view],
  path: '/api/crm/contacts',
  records: contacts,
  reduce: (records, { event, payload }) => {
    if (event !== 'createRelated') return undefined
    const { id, kind } = payload as CrmContactsRelated
    return records.map((contact) => {
      if (id !== contact.id) return contact
      const { relatedCounts } = contact
      return {
        ...contact,
        relatedCounts: { ...relatedCounts, [kind]: relatedCounts[kind] + 1 },
      }
    })
  },
  views: savedViews,
}

export const leadsResource: CollectionResource<CrmLead> = {
  countedViews: ['all'],
  definition: crm2DefinitionPtBr,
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
  views: leadSavedViews,
}
