import type { JsonValue } from '../../view-settings/lib/view-settings-schema'
import type {
  CollectionViewFilterValue,
  CollectionViewInput,
} from '../types/definition'
import type {
  CollectionViewChange,
  CollectionViewChangeOf,
  CollectionViewState,
  CollectionViewStateOf,
} from '../types/state'
import { collectionViewSettingsIds } from './resolve-collection-view-settings'

function filterValueList(
  value: CollectionViewFilterValue | undefined,
): readonly string[] {
  if (value === undefined) return []
  return typeof value === 'string' ? [value] : value
}

function stringList(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((entry): entry is string => typeof entry === 'string')
    : []
}

function hideableColumnIds(definition: CollectionViewInput): readonly string[] {
  return definition.columns
    .filter((column) => column.hideable)
    .map((column) => column.id)
}

export function collectionViewSettingsValue<
  const D extends CollectionViewInput,
>(
  definition: D,
  state: CollectionViewStateOf<D>,
): Readonly<Record<string, JsonValue>> {
  const input: CollectionViewInput = definition
  const current = state as unknown as CollectionViewState
  const value: Record<string, JsonValue> = {}

  const sorts = input.sorts ?? []
  if (sorts.length > 0) {
    value[collectionViewSettingsIds.sort] =
      current.sort?.id ?? input.defaults?.sort?.id ?? sorts[0]
  }
  if (Object.keys(input.groupings ?? {}).length > 0) {
    value[collectionViewSettingsIds.groupBy] = current.groupBy
  }
  for (const id of Object.keys(input.filters ?? {})) {
    value[`${collectionViewSettingsIds.filterPrefix}${id}`] = [
      ...filterValueList(current.filters[id]),
    ]
  }
  const hideable = hideableColumnIds(input)
  if (hideable.length > 0) {
    value[collectionViewSettingsIds.columns] = current.visibleColumns.filter(
      (id) => hideable.includes(id),
    )
  }
  return value
}

export interface CollectionViewSettingsDetails {
  readonly reason: 'clear' | 'item' | 'mode' | 'reset' | 'showAll'
  readonly id?: string
}

function visibleColumnsChange(
  definition: CollectionViewInput,
  state: CollectionViewState,
  next: Readonly<Record<string, unknown>>,
): CollectionViewChange {
  const hideable = hideableColumnIds(definition)
  const fixed = state.visibleColumns.filter((id) => !hideable.includes(id))
  return {
    type: 'visibleColumns',
    visibleColumns: [
      ...fixed,
      ...stringList(next[collectionViewSettingsIds.columns]),
    ],
  }
}

function sortChange(
  definition: CollectionViewInput,
  next: Readonly<Record<string, unknown>>,
): CollectionViewChange | null {
  const id = next[collectionViewSettingsIds.sort]
  if (typeof id !== 'string') return null
  const defaultSort = definition.defaults?.sort
  return {
    type: 'sort',
    sort: {
      id,
      direction: defaultSort?.id === id ? defaultSort.direction : 'asc',
    },
  }
}

function filterChange(
  definition: CollectionViewInput,
  state: CollectionViewState,
  next: Readonly<Record<string, unknown>>,
  itemId: string,
): CollectionViewChange | null {
  const filter = itemId.slice(collectionViewSettingsIds.filterPrefix.length)
  const spec = definition.filters?.[filter]
  if (spec === undefined) return null

  const chosen = stringList(next[itemId])
  if (spec.multiple) {
    return {
      type: 'filter',
      filter,
      value: chosen.length === 0 ? null : chosen,
    }
  }
  const previous = filterValueList(state.filters[filter])
  const added = chosen.filter((id) => !previous.includes(id))
  return {
    type: 'filter',
    filter,
    value: added.at(-1) ?? chosen.at(-1) ?? null,
  }
}

function itemChange(
  definition: CollectionViewInput,
  state: CollectionViewState,
  next: Readonly<Record<string, unknown>>,
  itemId: string,
): CollectionViewChange | null {
  const { columns, filterPrefix, groupBy, sort } = collectionViewSettingsIds
  if (itemId === sort) return sortChange(definition, next)
  if (itemId === groupBy) {
    const group = next[groupBy]
    return {
      type: 'groupBy',
      groupBy: typeof group === 'string' ? group : null,
    }
  }
  if (itemId === columns) return visibleColumnsChange(definition, state, next)
  if (itemId.startsWith(filterPrefix)) {
    return filterChange(definition, state, next, itemId)
  }
  return null
}

export function changeFromViewSettings<const D extends CollectionViewInput>(
  definition: D,
  state: CollectionViewStateOf<D>,
  next: Readonly<Record<string, unknown>>,
  details: CollectionViewSettingsDetails,
): CollectionViewChangeOf<D> | null {
  const input: CollectionViewInput = definition
  const current = state as unknown as CollectionViewState
  let change: CollectionViewChange | null = null
  switch (details.reason) {
    case 'clear':
      change = { type: 'clearFilters' }
      break
    case 'reset':
      change = { type: 'resetSettings' }
      break
    case 'showAll':
      change = visibleColumnsChange(input, current, next)
      break
    case 'item':
      change =
        details.id === undefined
          ? null
          : itemChange(input, current, next, details.id)
      break
    case 'mode':
      break
  }
  return change as unknown as CollectionViewChangeOf<D> | null
}
