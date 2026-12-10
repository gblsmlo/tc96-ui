import type { CollectionViewInput } from '../types/definition'
import type {
  CollectionViewCatalogOption,
  CollectionViewCatalogsOf,
} from '../types/parts'

export function collectionViewOptionLabel<const D extends CollectionViewInput>(
  definition: D,
  memberId: string,
  optionId: string,
  catalogs?: CollectionViewCatalogsOf<D>,
): string {
  const input: CollectionViewInput = definition
  const options =
    input.filters?.[memberId]?.options ??
    input.groupings?.[memberId]?.options ??
    input.actions?.[memberId]?.choices

  if (typeof options === 'string') {
    const catalog = (
      catalogs as
        | Readonly<
            Record<string, readonly CollectionViewCatalogOption[] | undefined>
          >
        | undefined
    )?.[options]
    const match = catalog?.find((option) => option.id === optionId)
    if (match !== undefined) return match.label
  }
  return input.labels.options?.[memberId]?.[optionId] ?? optionId
}
