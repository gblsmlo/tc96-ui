import type { CollectionViewInput } from '../types/definition'
import type { CollectionViewCatalogsOf } from '../types/parts'
import type { CollectionViewState } from '../types/state'

export function filterOptionIds<const D extends CollectionViewInput>(
  definition: D,
  state: CollectionViewState,
  filterId: string,
  catalogs?: CollectionViewCatalogsOf<D>,
): readonly string[] | null {
  throw new Error('not implemented')
}
