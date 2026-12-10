import type { CollectionViewInput } from '../types/definition'
import type {
  CollectionViewParts,
  CollectionViewPartsInput,
} from '../types/parts'

export function defineCollectionParts<
  const D extends CollectionViewInput,
  TOptions = undefined,
>(
  view: D,
  parts: CollectionViewPartsInput<NoInfer<D>, TOptions>,
): CollectionViewParts<D, TOptions> {
  return parts as unknown as CollectionViewParts<D, TOptions>
}
