import type {
  CollectionCatalogOption,
  CollectionCatalogsOf,
  CollectionDefinition,
  CollectionOptionsInput,
} from '../types/definition'
import { collectionOptionLabel } from './option-label'

export interface CollectionGroupLabels {
  readonly optionIds: readonly string[]
  readonly labelOf: (groupId: string) => string
  readonly idOf: (label: string) => string | undefined
}

function optionIdsOf(
  options: CollectionOptionsInput | undefined,
  catalogs:
    | Readonly<Record<string, readonly CollectionCatalogOption[] | undefined>>
    | undefined,
): readonly string[] {
  if (options === undefined) return []
  if (typeof options === 'string') {
    return catalogs?.[options]?.map((option) => option.id) ?? []
  }
  if ('by' in options) return [...new Set(Object.values(options.map).flat())]
  return options
}

export function collectionGroupLabels<const D extends CollectionDefinition>(
  definition: D,
  groupingId: string,
  catalogs?: CollectionCatalogsOf<D>,
): CollectionGroupLabels {
  const input: CollectionDefinition = definition
  const optionIds = optionIdsOf(
    input.groupings?.[groupingId]?.options,
    catalogs as
      | Readonly<Record<string, readonly CollectionCatalogOption[] | undefined>>
      | undefined,
  )
  const labelOf = (groupId: string) =>
    collectionOptionLabel(definition, groupingId, groupId, catalogs, 'grouping')

  const idsByLabel = new Map<string, string>()
  for (const id of optionIds) {
    const label = labelOf(id)
    if (!idsByLabel.has(label)) idsByLabel.set(label, id)
  }
  return {
    optionIds,
    labelOf,
    idOf: (label) => idsByLabel.get(label),
  }
}
