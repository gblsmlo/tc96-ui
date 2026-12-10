import type { CollectionViewInput } from '../types/definition'
import type { CollectionViewStateOf } from '../types/state'

export function initialCollectionViewState<const D extends CollectionViewInput>(
  definition: D,
): CollectionViewStateOf<D> {
  throw new Error('not implemented')
}
