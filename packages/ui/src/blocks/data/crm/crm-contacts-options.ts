import type {
  CrmContactsArchived,
  CrmContactsLeadStatus,
  CrmContactsMode,
  CrmContactsSort,
  CrmContactsVariant,
} from './types'

export const crmContactsVariants: readonly CrmContactsVariant[] = [
  'people',
  'companies',
]

export const crmContactsModes: readonly CrmContactsMode[] = ['list', 'table']

export const crmContactsSorts: readonly CrmContactsSort[] = [
  'name_asc',
  'name_desc',
  'created_desc',
]

export const crmContactsArchivedChoices: readonly CrmContactsArchived[] = [
  'include',
  'only',
]

export const crmContactsLeadStatuses: readonly CrmContactsLeadStatus[] = [
  'open',
  'won',
  'lost',
]
