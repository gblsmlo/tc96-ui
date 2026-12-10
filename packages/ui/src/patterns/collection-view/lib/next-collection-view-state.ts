import type { CollectionViewInput } from '../types/definition'
import type {
  CollectionViewChangeOf,
  CollectionViewStateOf,
} from '../types/state'

export function nextCollectionViewState<const D extends CollectionViewInput>(
  definition: D,
  state: CollectionViewStateOf<D>,
  change: CollectionViewChangeOf<D>,
): CollectionViewStateOf<D> {
  throw new Error('not implemented')
}
