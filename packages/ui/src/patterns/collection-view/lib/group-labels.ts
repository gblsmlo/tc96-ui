import type { CollectionViewInput } from '../types/definition'
import type { CollectionViewCatalogsOf } from '../types/parts'

export interface CollectionViewGroupLabels {
  readonly labelOf: (groupId: string) => string
  readonly idOf: (label: string) => string | undefined
}

export function collectionViewGroupLabels<const D extends CollectionViewInput>(
  definition: D,
  groupingId: string,
  catalogs?: CollectionViewCatalogsOf<D>,
): CollectionViewGroupLabels {
  throw new Error('not implemented')
}
