import type {
  CrmContactsArchived,
  CrmContactsLeadStatus,
  CrmContactsSort,
  CrmContactsVariant,
} from './types'

export const crmContactsVariants = [
  'people',
  'companies',
] as const satisfies readonly CrmContactsVariant[]

export const crmContactsSorts = [
  'name',
  'created',
] as const satisfies readonly CrmContactsSort[]

export const crmContactsArchivedChoices = [
  'include',
  'only',
] as const satisfies readonly CrmContactsArchived[]

export const crmContactsLeadStatuses = [
  'open',
  'won',
  'lost',
] as const satisfies readonly CrmContactsLeadStatus[]
