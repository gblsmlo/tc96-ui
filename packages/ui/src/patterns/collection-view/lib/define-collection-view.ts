import type { CollectionViewCheck } from '../types/checks'
import type { CollectionViewInput } from '../types/definition'

export function defineCollectionView<const D extends CollectionViewInput>(
  definition: D & NoInfer<CollectionViewCheck<D>>,
): D {
  throw new Error('not implemented')
}
