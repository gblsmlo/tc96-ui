import type {
  CrmContactsArchived,
  CrmContactsLeadStatus,
  CrmContactsSort,
} from './types'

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
