import type {
  CollectionViewCatalogOption,
  CollectionViewCatalogsOf,
  CollectionViewInput,
  CollectionViewOptionsInput,
} from '../types/definition'
import { collectionViewOptionLabel } from './option-label'

export interface CollectionViewGroupLabels {
  readonly optionIds: readonly string[]
  readonly labelOf: (groupId: string) => string
}

function optionIdsOf(
  options: CollectionViewOptionsInput | undefined,
  catalogs:
    | Readonly<
        Record<string, readonly CollectionViewCatalogOption[] | undefined>
      >
    | undefined,
): readonly string[] {
  if (options === undefined) return []
  if (typeof options === 'string') {
    return catalogs?.[options]?.map((option) => option.id) ?? []
  }
  if ('by' in options) return [...new Set(Object.values(options.map).flat())]
  return options
}

export function collectionViewGroupLabels<const D extends CollectionViewInput>(
  definition: D,
  groupingId: string,
  catalogs?: CollectionViewCatalogsOf<D>,
): CollectionViewGroupLabels {
  const input: CollectionViewInput = definition
  const optionIds = optionIdsOf(
    input.groupings?.[groupingId]?.options,
    catalogs as
      | Readonly<
          Record<string, readonly CollectionViewCatalogOption[] | undefined>
        >
      | undefined,
  )
  const labelOf = (groupId: string) =>
    collectionViewOptionLabel(
      definition,
      groupingId,
      groupId,
      catalogs,
      'grouping',
    )
  return {
    optionIds,
    labelOf,
  }
}
