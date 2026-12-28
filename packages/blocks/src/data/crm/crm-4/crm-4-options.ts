import type { CrmCompaniesArchived, CrmCompaniesSort } from './types'

export const crmCompaniesSorts = [
  'name',
  'created',
] as const satisfies readonly CrmCompaniesSort[]

export const crmCompaniesArchivedChoices = [
  'include',
  'only',
] as const satisfies readonly CrmCompaniesArchived[]
