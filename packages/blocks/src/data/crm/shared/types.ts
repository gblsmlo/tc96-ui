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

export type CrmPartyKind = 'company' | 'person'

export type CrmRelatedKind = 'comment' | 'document' | 'task'

export type CrmRelatedCounts = Readonly<Record<CrmRelatedKind, number>>
