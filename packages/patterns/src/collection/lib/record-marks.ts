import type {
  CollectionActionInput,
  CollectionDefinition,
  CollectionFilterInput,
  CollectionLayoutsInput,
  CollectionMarkInput,
  CollectionTexts,
} from '../types/definition'

type Layout = keyof CollectionLayoutsInput

export type CollectionMarkName = 'favorite' | 'pin'

export const collectionMarkActionIds = {
  favorite: ['favorite', 'unfavorite'],
  pin: ['pin', 'unpin'],
} as const satisfies Record<CollectionMarkName, readonly [string, string]>

export const favoriteFilterId = 'favorite'
/** The one value the favorite filter takes; without it the filter is off. */
export const favoriteFilterValue = 'true'

export type CollectionMarkAction = CollectionActionInput & {
  /** The mark the action changes: it applies to a record whose field is `value`. */
  readonly mark: { readonly field: string; readonly value: boolean }
}

export function isMarkAction(
  action: CollectionActionInput,
): action is CollectionMarkAction {
  return 'mark' in action
}

/** Whether a record carries the mark. A missing field is off. */
export function hasMark(
  mark: CollectionMarkInput | undefined,
  record: object,
): boolean {
  return (
    mark !== undefined &&
    (record as Readonly<Record<string, unknown>>)[mark.field] === true
  )
}

function markActions(
  name: CollectionMarkName,
  { field, when }: CollectionMarkInput,
  on: 'row' | 'selection',
): Record<string, CollectionMarkAction> {
  const [add, remove] = collectionMarkActionIds[name]
  const shared = when === undefined ? { on } : { on, when }
  return {
    [add]: { ...shared, icon: add, mark: { field, value: false } },
    [remove]: {
      ...shared,
      icon: remove,
      mark: { field, value: true },
      toggleOf: add,
    },
  }
}

function beforeDestructive(
  actions: Readonly<Record<string, CollectionActionInput>>,
  added: Readonly<Record<string, CollectionActionInput>>,
): Record<string, CollectionActionInput> {
  const entries = Object.entries(actions)
  const first = entries.findIndex(([, { tone }]) => tone === 'destructive')
  const at = first < 0 ? entries.length : first
  return Object.fromEntries([
    ...entries.slice(0, at),
    ...Object.entries(added),
    ...entries.slice(at),
  ])
}

/** The definition with the actions and the filter its `record.favorite` and `record.pin` stand for, so every resolver reads them like the declared ones. */
export function withRecordMarks<const D extends CollectionDefinition>(
  definition: D,
  texts: CollectionTexts,
): D {
  const input: CollectionDefinition = definition
  const { favorite, pin } = input.record
  if (favorite === undefined && pin === undefined) return definition

  const on = input.selection ? 'selection' : 'row'
  const added = {
    ...(favorite && markActions('favorite', favorite, on)),
    ...(pin && markActions('pin', pin, on)),
  }
  const { marks } = texts
  const actionLabels = {
    ...(favorite && {
      favorite: marks.favorite,
      unfavorite: marks.unfavorite,
    }),
    ...(pin && { pin: marks.pin, unpin: marks.unpin }),
  }
  const favoriteFilter: Record<string, CollectionFilterInput> =
    favorite === undefined
      ? {}
      : {
          [favoriteFilterId]: {
            icon: favoriteFilterId,
            options: [favoriteFilterValue],
          },
        }
  const result: CollectionDefinition = {
    ...input,
    actions: beforeDestructive(input.actions ?? {}, added),
    ...(favorite && { filters: { ...input.filters, ...favoriteFilter } }),
    labels: {
      ...input.labels,
      actions: { ...input.labels.actions, ...actionLabels },
      ...(favorite && {
        filters: {
          ...input.labels.filters,
          [favoriteFilterId]: marks.favorites,
        },
      }),
    },
  }
  return result as D
}

/** Whether the action is in the menu of a record in this layout. A mark goes to the selection bar where records can be selected: the menu takes it in the kanban, whose cards have no checkbox, in a gallery whose cards already have a menu, and in a collection without selection. The calendar never offers it. */
export function drawnOnRow(
  action: CollectionActionInput,
  definition: CollectionDefinition,
  layout: Layout | undefined,
): boolean {
  if (!isMarkAction(action)) {
    return typeof action.on === 'string'
      ? action.on === 'row'
      : action.on.includes('row')
  }
  if (layout === 'calendar') return false
  if (action.on === 'row' || layout === 'kanban') return true
  return (
    layout === 'gallery' &&
    Object.values(definition.actions ?? {}).some(
      (other) => !isMarkAction(other) && drawnOnRow(other, definition, layout),
    )
  )
}
