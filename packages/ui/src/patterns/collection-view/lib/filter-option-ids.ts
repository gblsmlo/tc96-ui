import type { CollectionViewInput } from '../types/definition'
import type { CollectionViewCatalogsOf } from '../types/parts'
import type { CollectionViewState } from '../types/state'

function unionOf(lists: readonly (readonly string[])[]): readonly string[] {
  return [...new Set(lists.flat())]
}

export function filterOptionIds<const D extends CollectionViewInput>(
  definition: D,
  state: CollectionViewState,
  filterId: string,
  catalogs?: CollectionViewCatalogsOf<D>,
): readonly string[] | null {
  const options = definition.filters?.[filterId]?.options
  if (options === undefined) return null
  if (typeof options === 'string') {
    const catalog = (
      catalogs as
        | Readonly<
            Record<string, readonly { readonly id: string }[] | undefined>
          >
        | undefined
    )?.[options]
    return catalog === undefined ? null : catalog.map((option) => option.id)
  }
  if (!('by' in options)) return options

  const { by, map } = options
  const parent = by === 'view' ? state.view : state.filters[by]
  if (parent === null || parent === undefined) {
    return unionOf(Object.values(map))
  }
  if (typeof parent === 'string') return map[parent] ?? null
  return unionOf(parent.map((value) => map[value] ?? []))
}
