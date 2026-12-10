import type {
  CollectionViewAddInput,
  CollectionViewChangeCheck,
  CollectionViewChangeInput,
  CollectionViewExtendCheck,
  CollectionViewExtended,
  CollectionViewRemoveInput,
} from '../types/checks'
import type { CollectionViewInput } from '../types/definition'

export function extendCollectionView<
  const D extends CollectionViewInput,
  const C extends CollectionViewChangeInput<D> = Record<never, never>,
  const R extends CollectionViewRemoveInput<D> = Record<never, never>,
  const A extends CollectionViewAddInput = Record<never, never>,
>(
  view: D,
  extension: {
    readonly change?: C
    readonly remove?: R
    readonly add?: A
  } & NoInfer<
    CollectionViewExtendCheck<D, R, A> & CollectionViewChangeCheck<D, C>
  >,
): CollectionViewExtended<D, R, A> {
  throw new Error('not implemented')
}
