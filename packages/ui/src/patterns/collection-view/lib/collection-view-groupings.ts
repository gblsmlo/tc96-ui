import type { CollectionGroupingDimension } from '../../collection/types/collection'
import type {
  CollectionViewCatalogsOf,
  CollectionViewInput,
} from '../types/definition'
import { collectionViewGroupLabels } from './group-labels'
import { formatCollectionViewText } from './resolve-collection-view-texts'

export function collectionViewGroupings<
  const D extends CollectionViewInput,
  TRecord extends object,
>(
  definition: D,
  catalogs: CollectionViewCatalogsOf<D> | undefined,
  noGroupValue: string,
  locale: string,
): CollectionGroupingDimension<TRecord>[] {
  const input: CollectionViewInput = definition
  return Object.entries(input.groupings ?? {}).map(([id, { field }]) => {
    const labels = collectionViewGroupLabels(definition, id, catalogs)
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
      unassignedLabel: formatCollectionViewText(noGroupValue, {
        grouping: label.toLocaleLowerCase(locale),
      }),
    }
  })
}
