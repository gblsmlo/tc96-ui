import type { CollectionGroupingDimension } from '../types/collection'
import type {
  CollectionCatalogsOf,
  CollectionDefinition,
} from '../types/definition'
import { collectionGroupLabels } from './group-labels'
import { formatCollectionText } from './resolve-collection-texts'

export function collectionGroupings<
  const D extends CollectionDefinition,
  TRecord extends object,
>(
  definition: D,
  catalogs: CollectionCatalogsOf<D> | undefined,
  noGroupValue: string,
  locale: string,
): CollectionGroupingDimension<TRecord>[] {
  const input: CollectionDefinition = definition
  return Object.entries(input.groupings ?? {}).map(([id, { field }]) => {
    const labels = collectionGroupLabels(definition, id, catalogs)
    const label = input.labels.groupings?.[id] ?? id
    return {
      getGroupId: (record) => {
        const value = (record as Readonly<Record<string, unknown>>)[field]
        return value == null ? null : String(value)
      },
      id,
      label,
      options: labels.optionIds.map((optionId) => ({
        id: optionId,
        label: labels.labelOf(optionId),
      })),
      unassignedLabel: formatCollectionText(noGroupValue, {
        grouping: label.toLocaleLowerCase(locale),
      }),
    }
  })
}
