import type { DataCollectionPerson } from '../../shared/collection/types'

export type CrmCompaniesSort = 'created' | 'name'

export type CrmCompaniesArchived = 'include' | 'only'

export interface CrmCompaniesOption {
  id: string
  label: string
}

export type CrmCompaniesPerson = DataCollectionPerson

/** A company of the CRM. */
export interface CrmCompaniesRecord {
  archived: boolean
  /** Where the company is, in one line, such as the city and the state. */
  address: string | null
  document: string | null
  id: string
  linkedin: string | null
  name: string
  ownerId: string | null
  phone: string | null
  sectorId: string | null
  tagIds: string[]
  website: string | null
}
