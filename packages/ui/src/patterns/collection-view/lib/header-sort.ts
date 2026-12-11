import type {
  CollectionViewInput,
  CollectionViewSortDirection,
} from '../types/definition'
import type { CollectionViewState } from '../types/state'

type Sort = NonNullable<CollectionViewState['sort']>

export function pickedCollectionViewSort(
  definition: CollectionViewInput,
  id: string,
): Sort {
  const defaultSort = definition.defaults?.sort
  return {
    id,
    direction: defaultSort?.id === id ? defaultSort.direction : 'asc',
  }
}

const flipped: Readonly<
  Record<CollectionViewSortDirection, CollectionViewSortDirection>
> = { asc: 'desc', desc: 'asc' }

export function headerSortChange(
  definition: CollectionViewInput,
  current: CollectionViewState['sort'],
  id: string,
): { readonly type: 'sort'; readonly sort: Sort } {
  return {
    type: 'sort',
    sort:
      current?.id === id
        ? { id, direction: flipped[current.direction] }
        : pickedCollectionViewSort(definition, id),
  }
}
