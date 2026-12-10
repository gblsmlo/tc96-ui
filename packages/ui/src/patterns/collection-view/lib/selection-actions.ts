import type {
  CollectionViewActionIds,
  CollectionViewInput,
  CollectionViewRecordOf,
} from '../types/definition'
import type { CollectionViewCatalogsOf } from '../types/parts'
import type { CollectionViewStateOf } from '../types/state'

export interface CollectionViewSelectionAction<D> {
  readonly id: CollectionViewActionIds<D>
  readonly label: string
  readonly icon: string | undefined
  readonly added: boolean
  readonly disabled: boolean
  readonly ids: readonly string[]
  readonly choices:
    | readonly { readonly id: string; readonly label: string }[]
    | null
}

export function resolveCollectionViewSelectionActions<
  const D extends CollectionViewInput,
>(
  definition: D,
  state: CollectionViewStateOf<D>,
  records: readonly CollectionViewRecordOf<D>[],
  catalogs?: CollectionViewCatalogsOf<D>,
): readonly CollectionViewSelectionAction<D>[] {
  throw new Error('not implemented')
}
