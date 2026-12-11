import { describe, expect, test } from 'bun:test'

import type {
  CollectionViewInput,
  CollectionViewType,
} from '../types/definition'
import type { CollectionViewStateOf } from '../types/state'
import {
  type CollectionViewSettingsDetails,
  changeFromViewSettings,
  collectionViewSettingsValue,
} from './view-settings-bridge'

interface Request {
  readonly id: string
  readonly title: string
}

const base = {
  key: 'requests',
  record: {
    type: {} as CollectionViewType<Request>,
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  columns: [
    { id: 'title' },
    { id: 'owner', hideable: true },
    { id: 'amount', hideable: true },
  ],
  sorts: ['newest', 'oldest'],
  filters: {
    status: { options: ['open', 'closed'] },
    tag: { multiple: true, options: ['ui', 'api'] },
  },
  groupings: { owner: { field: 'owner', options: 'people' } },
  labels: {
    columns: { title: 'Title', owner: 'Owner', amount: 'Amount' },
    sorts: { newest: 'Newest', oldest: 'Oldest' },
    filters: { status: 'Status', tag: 'Tag' },
    groupings: { owner: 'Owner' },
  },
} as const satisfies CollectionViewInput

const definition = {
  ...base,
  defaults: { sort: { id: 'newest', direction: 'desc' } },
} as const satisfies CollectionViewInput

const withoutDefaultSort = base

type State = CollectionViewStateOf<typeof definition>

const state: State = {
  layout: 'datatable',
  view: null,
  savedViewId: null,
  sort: { id: 'newest', direction: 'desc' },
  filters: { status: 'open', tag: ['ui'] },
  groupBy: 'owner',
  collapsedGroupIds: [],
  visibleColumns: ['title', 'owner'],
  selectedIds: [],
  page: 1,
  pageSize: null,
  density: 'medium',
  expandedIds: [],
  showSubRecords: true,
}

const settingsValue = {
  sort: 'newest',
  sortDirection: true,
  groupBy: 'owner',
  columns: ['owner'],
  'filter:status': 'open',
  'filter:tag': ['ui'],
}

function change(
  next: Readonly<Record<string, unknown>>,
  details: CollectionViewSettingsDetails,
) {
  return changeFromViewSettings(definition, state, next, details)
}

describe('changeFromViewSettings: the menu buttons', () => {
  test('clear becomes clearing the filters', () => {
    expect(change(settingsValue, { reason: 'clear' })).toEqual({
      type: 'clearFilters',
    })
  })

  test('reset becomes resetting the settings', () => {
    expect(change(settingsValue, { reason: 'reset' })).toEqual({
      type: 'resetSettings',
    })
  })
})

describe('changeFromViewSettings: an item', () => {
  test('a sort pick becomes a sort change in ascending order', () => {
    expect(
      change(
        { ...settingsValue, sort: 'oldest' },
        { reason: 'item', id: 'sort' },
      ),
    ).toEqual({ type: 'sort', sort: { id: 'oldest', direction: 'asc' } })
  })

  test('picking the default sort keeps the direction the definition defaults to', () => {
    expect(
      change(
        { ...settingsValue, sort: 'newest' },
        { reason: 'item', id: 'sort' },
      ),
    ).toEqual({ type: 'sort', sort: { id: 'newest', direction: 'desc' } })
  })

  test('picking any sort is ascending when the definition has no default sort', () => {
    expect(
      changeFromViewSettings(
        withoutDefaultSort,
        state,
        { ...settingsValue, sort: 'newest' },
        { reason: 'item', id: 'sort' },
      ),
    ).toEqual({ type: 'sort', sort: { id: 'newest', direction: 'asc' } })
  })

  test('the direction toggle flips the direction of the current sort', () => {
    const oldest: State = { ...state, sort: { id: 'oldest', direction: 'asc' } }
    expect(
      changeFromViewSettings(
        definition,
        oldest,
        { ...settingsValue, sort: 'oldest', sortDirection: true },
        { reason: 'item', id: 'sortDirection' },
      ),
    ).toEqual({ type: 'sort', sort: { id: 'oldest', direction: 'desc' } })
    expect(
      change(
        { ...settingsValue, sortDirection: false },
        { reason: 'item', id: 'sortDirection' },
      ),
    ).toEqual({ type: 'sort', sort: { id: 'newest', direction: 'asc' } })
  })

  test('the direction toggle sorts by the first sort when nothing is sorted', () => {
    expect(
      changeFromViewSettings(
        withoutDefaultSort,
        { ...state, sort: null },
        { ...settingsValue, sortDirection: true },
        { reason: 'item', id: 'sortDirection' },
      ),
    ).toEqual({ type: 'sort', sort: { id: 'newest', direction: 'desc' } })
  })

  test('a grouping pick becomes a groupBy change', () => {
    expect(
      change(
        { ...settingsValue, groupBy: 'owner' },
        { reason: 'item', id: 'groupBy' },
      ),
    ).toEqual({ type: 'groupBy', groupBy: 'owner' })
  })

  test('the no-grouping choice becomes a groupBy change to null', () => {
    expect(
      change(
        { ...settingsValue, groupBy: null },
        { reason: 'item', id: 'groupBy' },
      ),
    ).toEqual({ type: 'groupBy', groupBy: null })
  })

  test('a single filter pick becomes a filter change with its value', () => {
    expect(
      change(
        { ...settingsValue, 'filter:status': 'closed' },
        { reason: 'item', id: 'filter:status' },
      ),
    ).toEqual({ type: 'filter', filter: 'status', value: 'closed' })
  })

  test('the all choice of a filter becomes a filter change to null', () => {
    expect(
      change(
        { ...settingsValue, 'filter:status': null },
        { reason: 'item', id: 'filter:status' },
      ),
    ).toEqual({ type: 'filter', filter: 'status', value: null })
  })

  test('a multiple filter pick becomes a filter change with the picked ids', () => {
    expect(
      change(
        { ...settingsValue, 'filter:tag': ['ui', 'api'] },
        { reason: 'item', id: 'filter:tag' },
      ),
    ).toEqual({ type: 'filter', filter: 'tag', value: ['ui', 'api'] })
  })

  test('reports only the item that changed, whatever else the value holds', () => {
    const next = { ...settingsValue, sort: 'oldest', groupBy: null }
    expect(change(next, { reason: 'item', id: 'filter:status' })).toEqual({
      type: 'filter',
      filter: 'status',
      value: 'open',
    })
  })
})

describe('changeFromViewSettings: the columns', () => {
  test('a field toggle becomes a visibleColumns change with the columns left', () => {
    expect(
      change(
        { ...settingsValue, columns: [] },
        { reason: 'item', id: 'columns' },
      ),
    ).toEqual({ type: 'visibleColumns', visibleColumns: ['title'] })
    expect(
      change(
        { ...settingsValue, columns: ['owner', 'amount'] },
        { reason: 'item', id: 'columns' },
      ),
    ).toEqual({
      type: 'visibleColumns',
      visibleColumns: ['title', 'owner', 'amount'],
    })
  })

  test('show all becomes a visibleColumns change with every column shown', () => {
    expect(
      change(
        { ...settingsValue, columns: ['owner', 'amount'] },
        { reason: 'showAll', id: 'columns' },
      ),
    ).toEqual({
      type: 'visibleColumns',
      visibleColumns: ['title', 'owner', 'amount'],
    })
  })
})

describe('changeFromViewSettings: one change per gesture', () => {
  test('never reports more than one change object and does not write to its input', () => {
    const next = Object.freeze({
      ...settingsValue,
      columns: Object.freeze(['owner']),
    })
    const result = change(next, { reason: 'item', id: 'columns' })
    expect(Array.isArray(result)).toBe(false)
    expect(next.columns).toEqual(['owner'])
  })
})

describe('collectionViewSettingsValue', () => {
  test('reads the sort id, the grouping, the visible columns and each filter from the state', () => {
    const value = collectionViewSettingsValue(definition, state)
    expect(value.sort).toBe('newest')
    expect(value.sortDirection).toBe(true)
    expect(value.groupBy).toBe('owner')
    expect(value.columns).toEqual(['owner'])
    expect(value['filter:status']).toBe('open')
    expect(value['filter:tag']).toEqual(['ui'])
  })

  test('reads no grouping as null', () => {
    const value = collectionViewSettingsValue(definition, {
      ...state,
      groupBy: null,
    })
    expect(value.groupBy).toBeNull()
  })

  test('reads the kanban grouping when the kanban has no grouping in the state', () => {
    const board = {
      ...definition,
      layouts: { kanban: { groupBy: 'owner' } },
    } as const satisfies CollectionViewInput
    const value = collectionViewSettingsValue(board, {
      ...state,
      layout: 'kanban',
      groupBy: null,
    })
    expect(value.groupBy).toBe('owner')
  })

  test('round-trips: the value of a state, changed at one item, reports that item', () => {
    const value = {
      ...collectionViewSettingsValue(definition, state),
      groupBy: null,
    }
    expect(change(value, { reason: 'item', id: 'groupBy' })).toEqual({
      type: 'groupBy',
      groupBy: null,
    })
  })
})

describe('the layout tabs', () => {
  const layered = {
    ...definition,
    layouts: { datatable: true, list: true, gallery: true },
  } as const satisfies CollectionViewInput
  const listState: CollectionViewStateOf<typeof layered> = {
    ...state,
    layout: 'list',
  }
  const value = collectionViewSettingsValue(layered, listState) as {
    mode: string
    layouts: Record<string, Record<string, unknown>>
  }

  test('the value names the state layout and holds the same values in every tab', () => {
    expect(value.mode).toBe('list')
    expect(Object.keys(value.layouts)).toEqual(['datatable', 'list', 'gallery'])
    expect(value.layouts.gallery).toEqual(settingsValue)
    expect(value.layouts.list).toEqual(settingsValue)
  })

  test('a tab pick becomes one layout change', () => {
    expect(
      changeFromViewSettings(
        layered,
        listState,
        { ...value, mode: 'gallery' },
        { reason: 'mode', id: 'mode' },
      ),
    ).toEqual({ type: 'layout', layout: 'gallery' })
  })

  test('an item reads the values of the current tab', () => {
    expect(
      changeFromViewSettings(
        layered,
        listState,
        {
          ...value,
          layouts: {
            ...value.layouts,
            list: { ...settingsValue, sort: 'oldest' },
          },
        },
        { reason: 'item', id: 'sort' },
      ),
    ).toEqual({ type: 'sort', sort: { id: 'oldest', direction: 'asc' } })
  })

  test('a single layout keeps the flat value and reports no layout change', () => {
    expect(collectionViewSettingsValue(definition, state)).toEqual(
      settingsValue,
    )
    expect(
      change({ ...settingsValue, mode: 'gallery' }, { reason: 'mode' }),
    ).toBeNull()
  })
})

describe('the density', () => {
  const dense = {
    ...definition,
    density: true,
  } as const satisfies CollectionViewInput

  test('the value reads the density of the state only when the menu offers it', () => {
    expect(collectionViewSettingsValue(dense, state).density).toBe('medium')
    expect(
      collectionViewSettingsValue(definition, state).density,
    ).toBeUndefined()
  })

  test('a density pick becomes one density change', () => {
    const value = {
      ...collectionViewSettingsValue(dense, state),
      density: 'compact',
    }
    expect(
      changeFromViewSettings(dense, state, value, {
        reason: 'item',
        id: 'density',
      }),
    ).toEqual({ type: 'density', density: 'compact' })
  })

  test('a value that is not a density reports nothing', () => {
    const value = {
      ...collectionViewSettingsValue(dense, state),
      density: 'huge',
    }
    expect(
      changeFromViewSettings(dense, state, value, {
        reason: 'item',
        id: 'density',
      }),
    ).toBeNull()
  })
})

describe('the sub-records toggle', () => {
  const tree = {
    ...definition,
    record: {
      ...definition.record,
      subRecords: { field: 'children', hideable: true },
    },
  } as const satisfies CollectionViewInput

  test('the value reads showSubRecords only when the menu offers it', () => {
    expect(collectionViewSettingsValue(tree, state).subRecords).toBe(true)
    expect(
      collectionViewSettingsValue(definition, state).subRecords,
    ).toBeUndefined()
  })

  test('turning the toggle off becomes one showSubRecords change', () => {
    const value = {
      ...collectionViewSettingsValue(tree, state),
      subRecords: false,
    }
    expect(
      changeFromViewSettings(tree, state, value, {
        reason: 'item',
        id: 'subRecords',
      }),
    ).toEqual({ type: 'showSubRecords', showSubRecords: false })
  })
})
