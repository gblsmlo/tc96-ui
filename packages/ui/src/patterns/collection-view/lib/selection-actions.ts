import type {
  CollectionViewActionIds,
  CollectionViewActionInput,
  CollectionViewCatalogOption,
  CollectionViewCatalogsOf,
  CollectionViewInput,
  CollectionViewOptionsInput,
  CollectionViewRecordOf,
} from '../types/definition'
import type { CollectionViewState, CollectionViewStateOf } from '../types/state'
import { isAllowedBy } from './is-allowed-by'
import { collectionViewOptionLabel } from './option-label'

export interface CollectionViewSelectionAction<D> {
  readonly id: CollectionViewActionIds<D>
  readonly label: string
  readonly icon: string | undefined
  readonly tone: 'destructive' | undefined
  readonly added: boolean
  readonly disabled: boolean
  readonly ids: readonly string[]
  readonly choices:
    | readonly { readonly id: string; readonly label: string }[]
    | null
}

type RecordFields = Readonly<Record<string, unknown>>

function offersSelection(action: CollectionViewActionInput): boolean {
  return typeof action.on === 'string'
    ? action.on === 'selection'
    : action.on.includes('selection')
}

export function choiceIdsOf(
  choices: CollectionViewOptionsInput,
  catalogs:
    | Readonly<
        Record<string, readonly CollectionViewCatalogOption[] | undefined>
      >
    | undefined,
): readonly string[] {
  if (typeof choices === 'string') {
    return catalogs?.[choices]?.map((option) => option.id) ?? []
  }
  if ('by' in choices) return [...new Set(Object.values(choices.map).flat())]
  return choices
}

export function resolveCollectionViewSelectionActions<
  const D extends CollectionViewInput,
>(
  definition: D,
  state: CollectionViewStateOf<D>,
  records: readonly CollectionViewRecordOf<D>[],
  catalogs?: CollectionViewCatalogsOf<D>,
): readonly CollectionViewSelectionAction<D>[] {
  const input: CollectionViewInput = definition
  const current = state as unknown as CollectionViewState
  const rows = records as unknown as readonly RecordFields[]
  const added = (input as { __added?: { actions?: readonly string[] } }).__added
    ?.actions
  const catalogOptions = catalogs as
    | Readonly<
        Record<string, readonly CollectionViewCatalogOption[] | undefined>
      >
    | undefined

  const recordsById = new Map<string, RecordFields>()
  for (const row of rows) recordsById.set(String(row[input.record.key]), row)

  const onScreen = current.selectedIds.filter((selectedId) =>
    recordsById.has(selectedId),
  )

  return Object.entries(input.actions ?? {})
    .filter(([, action]) => offersSelection(action))
    .map(([id, action]) => {
      const ids = onScreen.filter((selectedId) => {
        const row = recordsById.get(selectedId)
        return row !== undefined && isAllowedBy(action.when, row)
      })
      const overMax = action.max !== undefined && onScreen.length > action.max
      return {
        id,
        label: input.labels.actions?.[id] ?? id,
        icon: action.icon,
        tone: action.tone,
        added: added?.includes(id) ?? false,
        disabled: overMax || ids.length === 0,
        ids,
        choices:
          action.choices === undefined
            ? null
            : choiceIdsOf(action.choices, catalogOptions).map((choiceId) => ({
                id: choiceId,
                label: collectionViewOptionLabel(
                  definition,
                  id,
                  choiceId,
                  catalogs,
                  'action',
                ),
              })),
      }
    }) as unknown as readonly CollectionViewSelectionAction<D>[]
}
