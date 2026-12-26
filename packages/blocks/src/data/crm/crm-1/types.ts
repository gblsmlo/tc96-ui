import type { StatusCategory } from '@tc96/primitives/lib/vocabulary'
import type { DataCollectionPerson } from '../../shared/collection/types'
import type { CrmContactsOption, CrmContactsPerson } from '../shared/types'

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

export interface CrmContactsRecord extends CrmContactsPerson {
  kind: CrmContactsKind
  ownerId: string | null
  /** How many comments, documents and tasks the contact has. */
  relatedCounts: Readonly<Record<CrmContactsRelatedKind, number>>
  stageId: string | null
}
