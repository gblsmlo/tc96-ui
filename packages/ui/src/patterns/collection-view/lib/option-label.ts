import type { CollectionViewInput } from '../types/definition'
import type { CollectionViewCatalogsOf } from '../types/parts'

export function collectionViewOptionLabel<const D extends CollectionViewInput>(
  definition: D,
  memberId: string,
  optionId: string,
  catalogs?: CollectionViewCatalogsOf<D>,
): string {
  throw new Error('not implemented')
}
