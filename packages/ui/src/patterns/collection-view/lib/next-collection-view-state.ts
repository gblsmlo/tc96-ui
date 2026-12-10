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
import { filterOptionIds } from './filter-option-ids'
import { initialCollectionViewState } from './initial-collection-view-state'

type State = CollectionViewState
type Change = CollectionViewChange
type Filters = State['filters']

function sameList(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((item, index) => item === b[index])
}

function sameFilterValue(
  a: CollectionViewFilterValue | undefined,
  b: CollectionViewFilterValue | undefined,
): boolean {
  if (a === undefined || b === undefined) return a === b
  if (typeof a === 'string' || typeof b === 'string') return a === b
  return sameList(a, b)
}

function sameFilters(a: Filters, b: Filters): boolean {
  const keys = Object.keys(a)
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => sameFilterValue(a[key], b[key]))
  )
}

function sameSort(a: State['sort'], b: State['sort']): boolean {
  if (a === null || b === null) return a === b
  return a.id === b.id && a.direction === b.direction
}

function sameState(a: State, b: State): boolean {
  return (
    a.layout === b.layout &&
    a.view === b.view &&
    a.savedViewId === b.savedViewId &&
    a.search === b.search &&
    a.groupBy === b.groupBy &&
    a.page === b.page &&
    a.density === b.density &&
    sameSort(a.sort, b.sort) &&
    sameFilters(a.filters, b.filters) &&
    sameList(a.collapsedGroupIds, b.collapsedGroupIds) &&
    sameList(a.visibleColumns, b.visibleColumns) &&
    sameList(a.selectedIds, b.selectedIds)
  )
}

function settle(state: State, candidate: State, resetPage: boolean): State {
  if (sameState(state, candidate)) return state
  return resetPage ? { ...candidate, page: 1 } : candidate
}

function withFilter(
  filters: Filters,
  id: string,
  value: CollectionViewFilterValue | undefined,
): Filters {
  const next: Record<string, CollectionViewFilterValue | undefined> = {
    ...filters,
  }
  if (value === undefined) delete next[id]
  else next[id] = value
  return next
}

function normalizeFilterValue(
  value: CollectionViewFilterValue | null,
): CollectionViewFilterValue | undefined {
  if (value === null || value === '') return undefined
  if (typeof value === 'string') return value
  return value.length === 0 ? undefined : [...value]
}

function keepOffered(
  value: CollectionViewFilterValue | undefined,
  offered: readonly string[] | null,
): CollectionViewFilterValue | undefined {
  if (value === undefined || offered === null || offered.length === 0) {
    return value
  }
  if (typeof value === 'string') {
    return offered.includes(value) ? value : undefined
  }
  const kept = value.filter((id) => offered.includes(id))
  if (kept.length === value.length) return value
  return kept.length === 0 ? undefined : kept
}

function filterParent(options: unknown): string | null {
  if (typeof options !== 'object' || options === null || !('by' in options)) {
    return null
  }
  return typeof options.by === 'string' ? options.by : null
}

function dropUnofferedFilters(
  definition: CollectionViewInput,
  candidate: State,
  parentId: string,
  visited: Set<string> = new Set(),
): State {
  if (visited.has(parentId)) return candidate
  visited.add(parentId)

  let next = candidate
  for (const [id, filter] of Object.entries(definition.filters ?? {})) {
    if (filterParent(filter.options) !== parentId) continue
    const current = next.filters[id]
    const kept = keepOffered(current, filterOptionIds(definition, next, id))
    if (kept === current) continue
    next = { ...next, filters: withFilter(next.filters, id, kept) }
    next = dropUnofferedFilters(definition, next, id, visited)
  }
  return next
}

function kanbanGroupBy(
  definition: CollectionViewInput,
  layout: State['layout'],
  groupBy: State['groupBy'],
): State['groupBy'] {
  const kanban = definition.layouts.kanban
  return layout === 'kanban' && groupBy === null && kanban !== undefined
    ? kanban.groupBy
    : groupBy
}

function reduce(
  definition: CollectionViewInput,
  state: State,
  change: Change,
): State {
  switch (change.type) {
    case 'layout':
      return settle(
        state,
        {
          ...state,
          layout: change.layout,
          groupBy: kanbanGroupBy(definition, change.layout, state.groupBy),
        },
        false,
      )
    case 'view':
      return settle(
        state,
        dropUnofferedFilters(
          definition,
          { ...state, view: change.view, savedViewId: null },
          'view',
        ),
        true,
      )
    case 'savedView':
      if (change.savedViewId === state.savedViewId) return state
      return { ...state, savedViewId: change.savedViewId, page: 1 }
    case 'sort':
      if (sameSort(state.sort, change.sort)) return state
      return {
        ...state,
        sort: change.sort === null ? null : { ...change.sort },
        page: 1,
      }
    case 'filter': {
      const value = normalizeFilterValue(change.value)
      if (sameFilterValue(state.filters[change.filter], value)) return state
      return settle(
        state,
        dropUnofferedFilters(
          definition,
          {
            ...state,
            filters: withFilter(state.filters, change.filter, value),
          },
          change.filter,
        ),
        true,
      )
    }
    case 'clearFilters':
      if (Object.keys(state.filters).length === 0) return state
      return { ...state, filters: {}, page: 1 }
    case 'resetSettings': {
      const initial = initialCollectionViewState(definition) as unknown as State
      return settle(
        state,
        {
          ...state,
          sort: initial.sort,
          filters: initial.filters,
          groupBy: kanbanGroupBy(definition, state.layout, initial.groupBy),
          visibleColumns: initial.visibleColumns,
          density: initial.density,
          collapsedGroupIds: [],
        },
        true,
      )
    }
    case 'search':
      if (change.search === state.search) return state
      return { ...state, search: change.search, page: 1 }
    case 'groupBy':
      if (change.groupBy === state.groupBy) return state
      return {
        ...state,
        groupBy: change.groupBy,
        collapsedGroupIds: [],
        page: 1,
      }
    case 'collapseGroup': {
      const collapsed = state.collapsedGroupIds.includes(change.groupId)
      if (collapsed === change.collapsed) return state
      return {
        ...state,
        collapsedGroupIds: change.collapsed
          ? [...state.collapsedGroupIds, change.groupId]
          : state.collapsedGroupIds.filter((id) => id !== change.groupId),
      }
    }
    case 'visibleColumns': {
      const requested = new Set<string>(change.visibleColumns)
      return settle(
        state,
        {
          ...state,
          visibleColumns: definition.columns
            .map((column) => column.id)
            .filter((id) => requested.has(id)),
        },
        false,
      )
    }
    case 'select':
      return settle(
        state,
        { ...state, selectedIds: [...new Set(change.selectedIds)] },
        false,
      )
    case 'page': {
      const page = Number.isFinite(change.page)
        ? Math.max(1, Math.floor(change.page))
        : state.page
      return page === state.page ? state : { ...state, page }
    }
    case 'density':
      return change.density === state.density
        ? state
        : { ...state, density: change.density }
  }
}

const changesOnScreenRecords: ReadonlySet<Change['type']> = new Set([
  'clearFilters',
  'filter',
  'groupBy',
  'page',
  'resetSettings',
  'savedView',
  'search',
  'sort',
  'view',
])

function reduceKeepingOnePageSelection(
  definition: CollectionViewInput,
  state: State,
  change: Change,
): State {
  const next = reduce(definition, state, change)
  if (next === state || !changesOnScreenRecords.has(change.type)) return next
  return next.selectedIds.length === 0 ? next : { ...next, selectedIds: [] }
}

export function nextCollectionViewState<const D extends CollectionViewInput>(
  definition: D,
  state: CollectionViewStateOf<D>,
  change: CollectionViewChangeOf<D>,
): CollectionViewStateOf<D> {
  return reduceKeepingOnePageSelection(
    definition,
    state as unknown as State,
    change as unknown as Change,
  ) as unknown as CollectionViewStateOf<D>
}
