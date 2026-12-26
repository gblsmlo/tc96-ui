import type { StatusCategory } from '@tc96/primitives/lib/vocabulary'
import type { DataCollectionPerson } from '../../shared/collection/types'

export type CrmContactsVariant = 'companies' | 'people'

export type CrmContactsSort = 'created' | 'name'

export type CrmContactsArchived = 'include' | 'only'

export type CrmContactsLeadStatus = 'lost' | 'open' | 'won'

export interface CrmContactsOption {
  id: string
  label: string
}

export type CrmContactsKind = 'company' | 'person'

export interface CrmContactsStage extends CrmContactsOption {
  category?: StatusCategory
}

export type CrmContactsRelatedKind = 'comment' | 'document' | 'task'

export interface CrmContactsRelated {
  /** The contact the items belong to. */
  id: string
  kind: CrmContactsRelatedKind
}

export interface Crm1PartsOptions {
  /** The people the Owner avatar of the card offers. */
  readonly owners: readonly DataCollectionPerson[]
  /** The stages with the category that gives each one its icon and color. */
  readonly stages: readonly CrmContactsStage[]
}

export interface CrmContactsRecord {
  archived: boolean
  document: string | null
  email: string | null
  id: string
  kind: CrmContactsKind
  name: string
  ownerId: string | null
  phone: string | null
  /** How many comments, documents and tasks the contact has. */
  relatedCounts: Readonly<Record<CrmContactsRelatedKind, number>>
  stageId: string | null
  /** What the contact is about, shown on the card in up to two lines. */
  summary: string | null
  tagIds: string[]
}
