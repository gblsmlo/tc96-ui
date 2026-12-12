import type { JsonValue } from '../../collection-toolbar/view-settings/lib/view-settings-schema'
import type {
  CollectionViewFilterValue,
  CollectionViewInput,
  CollectionViewLayoutsInput,
} from '../types/definition'
import type {
  CollectionViewChange,
  CollectionViewChangeOf,
  CollectionViewState,
  CollectionViewStateOf,
} from '../types/state'
import { pickedCollectionViewSort } from './header-sort'
import { kanbanGroupBy } from './kanban-group-by'
import {
  collectionViewDensities,
  collectionViewLayoutModes,
  collectionViewSettingsIds,
  withLayoutModes,
} from './resolve-collection-view-settings'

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
    value[collectionViewSettingsIds.sortDirection] =
      (current.sort ?? input.defaults?.sort)?.direction === 'desc'
  }
  if (Object.keys(input.groupings ?? {}).length > 0) {
    value[collectionViewSettingsIds.groupBy] = kanbanGroupBy(
      input,
      current.layout,
      current.groupBy,
    )
  }
  if (input.density) {
    value[collectionViewSettingsIds.density] = current.density
  }
  if (input.record.subRecords?.hideable) {
    value[collectionViewSettingsIds.subRecords] = current.showSubRecords
  }
  for (const [id, filter] of Object.entries(input.filters ?? {})) {
    const list = filterValueList(current.filters[id])
    value[`${collectionViewSettingsIds.filterPrefix}${id}`] = filter.multiple
      ? [...list]
      : (list[0] ?? null)
  }
  const hideable = hideableColumnIds(input)
  if (hideable.length > 0) {
    value[collectionViewSettingsIds.columns] = current.visibleColumns.filter(
      (id) => hideable.includes(id),
    )
  }
  return withLayoutModes(
    collectionViewLayoutModes(input),
    current.layout,
    value,
  )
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
      ...new Set([
        ...fixed,
        ...stringList(next[collectionViewSettingsIds.columns]),
      ]),
    ],
  }
}

function sortChange(
  definition: CollectionViewInput,
  next: Readonly<Record<string, unknown>>,
): CollectionViewChange | null {
  const id = next[collectionViewSettingsIds.sort]
  if (typeof id !== 'string') return null
  return { type: 'sort', sort: pickedCollectionViewSort(definition, id) }
}

function sortDirectionChange(
  definition: CollectionViewInput,
  state: CollectionViewState,
  next: Readonly<Record<string, unknown>>,
): CollectionViewChange | null {
  const id =
    state.sort?.id ?? definition.defaults?.sort?.id ?? definition.sorts?.[0]
  if (id === undefined) return null
  return {
    type: 'sort',
    sort: {
      id,
      direction:
        next[collectionViewSettingsIds.sortDirection] === true ? 'desc' : 'asc',
    },
  }
}

function filterChange(
  definition: CollectionViewInput,
  next: Readonly<Record<string, unknown>>,
  itemId: string,
): CollectionViewChange | null {
  const filter = itemId.slice(collectionViewSettingsIds.filterPrefix.length)
  const spec = definition.filters?.[filter]
  if (spec === undefined) return null

  if (spec.multiple) {
    const chosen = stringList(next[itemId])
    return {
      type: 'filter',
      filter,
      value: chosen.length === 0 ? null : chosen,
    }
  }
  const picked = next[itemId]
  return {
    type: 'filter',
    filter,
    value: typeof picked === 'string' ? picked : null,
  }
}

function itemChange(
  definition: CollectionViewInput,
  state: CollectionViewState,
  next: Readonly<Record<string, unknown>>,
  itemId: string,
): CollectionViewChange | null {
  const {
    columns,
    density,
    filterPrefix,
    groupBy,
    sort,
    sortDirection,
    subRecords,
  } = collectionViewSettingsIds
  if (itemId === sort) return sortChange(definition, next)
  if (itemId === sortDirection) {
    return sortDirectionChange(definition, state, next)
  }
  if (itemId === groupBy) {
    const group = next[groupBy]
    return {
      type: 'groupBy',
      groupBy: typeof group === 'string' ? group : null,
    }
  }
  if (itemId === columns) return visibleColumnsChange(definition, state, next)
  if (itemId === density) {
    const picked = collectionViewDensities.find(
      (value) => value === next[density],
    )
    return picked === undefined ? null : { type: 'density', density: picked }
  }
  if (itemId === subRecords) {
    return { type: 'showSubRecords', showSubRecords: next[subRecords] === true }
  }
  if (itemId.startsWith(filterPrefix)) {
    return filterChange(definition, next, itemId)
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
  const modes: readonly string[] = collectionViewLayoutModes(input)
  const layout = modes.includes(next.mode as string)
    ? (next.mode as keyof CollectionViewLayoutsInput)
    : null
  const values =
    layout === null
      ? next
      : ((next.layouts as Readonly<Record<string, Record<string, unknown>>>)[
          layout
        ] ?? {})
  let change: CollectionViewChange | null = null
  switch (details.reason) {
    case 'clear':
      change = { type: 'clearFilters' }
      break
    case 'reset':
      change = { type: 'resetSettings' }
      break
    case 'showAll':
      change = visibleColumnsChange(input, current, values)
      break
    case 'item':
      change =
        details.id === undefined
          ? null
          : itemChange(input, current, values, details.id)
      break
    case 'mode':
      change = layout === null ? null : { type: 'layout', layout }
      break
  }
  return change as unknown as CollectionViewChangeOf<D> | null
}
