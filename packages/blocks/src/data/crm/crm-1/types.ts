export type CrmContactsSort = 'created' | 'name'

export type CrmContactsArchived = 'include' | 'only'

export type CrmContactsLeadStatus = 'lost' | 'open' | 'won'

export interface CrmContactsOption {
  id: string
  label: string
}

/** A person of the CRM. */
export interface CrmContactsRecord {
  archived: boolean
  /** The name of the company the person works at. */
  company: string | null
  document: string | null
  email: string | null
  id: string
  jobTitle: string | null
  linkedin: string | null
  name: string
  phone: string | null
  tagIds: string[]
}
