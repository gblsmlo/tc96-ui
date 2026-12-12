import type {
  CollectionViewActionIds,
  CollectionViewActionInput,
  CollectionViewCatalogOption,
  CollectionViewCatalogsOf,
  CollectionViewInput,
  CollectionViewOptionsInput,
  CollectionViewRecordOf,
} from '../types/definition'
import { isAllowedBy } from './is-allowed-by'
import { collectionViewOptionLabel } from './option-label'
import { choiceIdsOf } from './selection-actions'

export interface CollectionViewRowAction<D> {
  readonly id: CollectionViewActionIds<D>
  readonly label: string
  readonly icon: string | undefined
  readonly tone: 'destructive' | undefined
  readonly added: boolean
  readonly choices:
    | readonly { readonly id: string; readonly label: string }[]
    | null
}

type CatalogOptions =
  | Readonly<Record<string, readonly CollectionViewCatalogOption[] | undefined>>
  | undefined

function rowChoiceIdsOf(
  choices: CollectionViewOptionsInput,
  record: Readonly<Record<string, unknown>>,
  catalogs: CatalogOptions,
): readonly string[] {
  if (typeof choices !== 'string' && 'by' in choices) {
    return choices.map[String(record[choices.by])] ?? []
  }
  return choiceIdsOf(choices, catalogs)
}

function drawnOnRow(action: CollectionViewActionInput): boolean {
  const onRow =
    typeof action.on === 'string'
      ? action.on === 'row'
      : action.on.includes('row')
  return onRow
}

export function collectionViewHasRowActions(
  definition: CollectionViewInput,
): boolean {
  return Object.values(definition.actions ?? {}).some(drawnOnRow)
}

export function resolveCollectionViewRowActions<
  const D extends CollectionViewInput,
>(
  definition: D,
  record: CollectionViewRecordOf<D>,
  catalogs?: CollectionViewCatalogsOf<D>,
): readonly CollectionViewRowAction<D>[] {
  const input: CollectionViewInput = definition
  const added = (input as { __added?: { actions?: readonly string[] } }).__added
    ?.actions
  return Object.entries(input.actions ?? {})
    .filter(
      ([, action]) =>
        drawnOnRow(action) && isAllowedBy(action.when, record as object),
    )
    .map(([id, action]) => ({
      id,
      label: input.labels.actions?.[id] ?? id,
      icon: action.icon,
      tone: action.tone,
      added: added?.includes(id) ?? false,
      choices:
        action.choices === undefined
          ? null
          : rowChoiceIdsOf(
              action.choices,
              record as Readonly<Record<string, unknown>>,
              catalogs as CatalogOptions,
            ).map((choiceId) => ({
              id: choiceId,
              label: collectionViewOptionLabel(
                definition,
                id,
                choiceId,
                catalogs,
                'action',
              ),
            })),
    })) as unknown as readonly CollectionViewRowAction<D>[]
}
