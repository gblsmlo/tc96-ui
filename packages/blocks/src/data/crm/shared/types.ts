import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'

/** The props every CRM block takes: the ones of `Collection`, with the records as they come from the consumer. */
export type CrmBlockProps<
  D extends CollectionDefinition,
  TOptions,
  TRecord,
> = Omit<CollectionProps<D, TOptions>, 'definition' | 'parts' | 'records'> & {
  /** Overrides the definition of the block, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the parts map of the block, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, TOptions>
  /** The page to show, already filtered, sorted and paginated. */
  records: readonly TRecord[]
}

export type CrmContactsVariant = 'companies' | 'people'

export type CrmContactsSort = 'created' | 'name'

export type CrmContactsArchived = 'include' | 'only'

export type CrmContactsLeadStatus = 'lost' | 'open' | 'won'

export interface CrmContactsOption {
  id: string
  label: string
}

export interface CrmContactsContact {
  archived: boolean
  document: string | null
  id: string
  name: string
  phone: string | null
  tagIds: string[]
}

export interface CrmContactsPerson extends CrmContactsContact {
  email: string | null
}

export interface CrmContactsCompany extends CrmContactsContact {
  sectorId: string | null
}

export interface CrmContactsPartsOptions {
  /** The confirmed search text the search field shows; without it the toolbar has no search field. */
  readonly search?: string
}
