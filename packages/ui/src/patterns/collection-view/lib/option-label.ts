import type {
  CollectionViewCatalogOption,
  CollectionViewCatalogsOf,
  CollectionViewInput,
  CollectionViewOptionsInput,
} from '../types/definition'

export type CollectionViewMemberKind = 'action' | 'filter' | 'grouping'

function optionsOf(
  input: CollectionViewInput,
  memberId: string,
  kind: CollectionViewMemberKind | undefined,
): readonly (CollectionViewOptionsInput | undefined)[] {
  const byKind = {
    action: input.actions?.[memberId]?.choices,
    filter: input.filters?.[memberId]?.options,
    grouping: input.groupings?.[memberId]?.options,
  }
  return kind === undefined
    ? [byKind.filter, byKind.grouping, byKind.action]
    : [byKind[kind]]
}

export function collectionViewOptionLabel<const D extends CollectionViewInput>(
  definition: D,
  memberId: string,
  optionId: string,
  catalogs?: CollectionViewCatalogsOf<D>,
  kind?: CollectionViewMemberKind,
): string {
  const input: CollectionViewInput = definition
  const catalogMap = catalogs as
    | Readonly<
        Record<string, readonly CollectionViewCatalogOption[] | undefined>
      >
    | undefined

  for (const options of optionsOf(input, memberId, kind)) {
    if (typeof options !== 'string') continue
    const match = catalogMap?.[options]?.find(
      (option) => option.id === optionId,
    )
    if (match !== undefined) return match.label
  }
  return input.labels.options?.[memberId]?.[optionId] ?? optionId
}
