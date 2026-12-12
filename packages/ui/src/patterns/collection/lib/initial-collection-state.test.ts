import { describe, expect, test } from 'bun:test'

import type { CollectionDefinition, CollectionType } from '../types/definition'
import { initialCollectionState } from './initial-collection-state'

interface Request {
  readonly id: string
  readonly title: string
}

const record = {
  type: {} as CollectionType<Request>,
  key: 'id',
  label: 'title',
} as const

function make<const D extends CollectionDefinition>(definition: D): D {
  return definition
}

const full = make({
  key: 'requests',
  record,
  layouts: { list: true, datatable: true },
  views: { items: ['mine', 'team'] },
  columns: [
    { id: 'title' },
    { id: 'status' },
    { id: 'owner', hideable: true },
    { id: 'office', hideable: true },
  ],
  sorts: ['newest'],
  groupings: { status: { field: 'status', options: ['open'] } },
  labels: {
    columns: {
      title: 'Title',
      status: 'Status',
      owner: 'Owner',
      office: 'Office',
    },
  },
})

describe('initialCollectionState: fixed values', () => {
  test('a definition with no defaults starts clean on page 1', () => {
    expect(initialCollectionState(full)).toEqual({
      layout: 'list',
      view: 'mine',
      savedViewId: null,
      sort: null,
      filters: {},
      groupBy: null,
      collapsedGroupIds: [],
      visibleColumns: ['title', 'status', 'owner', 'office'],
      selectedIds: [],
      page: 1,
      pageSize: null,
      density: 'medium',
      expandedIds: [],
      showSubRecords: true,
    })
  })

  test('takes showSubRecords from the defaults', () => {
    expect(
      initialCollectionState({
        ...full,
        defaults: { showSubRecords: false },
      }).showSubRecords,
    ).toBe(false)
  })
})

describe('initialCollectionState: page size', () => {
  const paged = make({ ...full, pagination: true, pageSizes: [10, 20, 50] })

  test('starts at the first page size the definition offers', () => {
    expect(initialCollectionState(paged).pageSize).toBe(10)
  })

  test('takes pageSize from the defaults', () => {
    expect(
      initialCollectionState({ ...paged, defaults: { pageSize: 20 } }).pageSize,
    ).toBe(20)
  })
})

describe('initialCollectionState: layout', () => {
  test('takes the first layout in the order the definition declares them', () => {
    expect(initialCollectionState(full).layout).toBe('list')
    const reversed = make({
      ...full,
      layouts: { datatable: true, list: true },
    })
    expect(initialCollectionState(reversed).layout).toBe('datatable')
  })

  test('takes the layout the defaults name over the first one', () => {
    const named = make({
      ...full,
      defaults: { layout: 'datatable' },
    })
    expect(initialCollectionState(named).layout).toBe('datatable')
  })
})

describe('initialCollectionState: view', () => {
  test('is null when the definition shows every view', () => {
    const all = make({ ...full, views: { all: true, items: ['mine', 'team'] } })
    expect(initialCollectionState(all).view).toBeNull()
  })

  test('is the first view when the definition does not show every view', () => {
    expect(initialCollectionState(full).view).toBe('mine')
  })

  test('is null when the definition declares views without items and without all', () => {
    const empty = make({ ...full, views: { items: [] } })
    expect(initialCollectionState(empty).view).toBeNull()
  })

  test('is null when the definition declares no views', () => {
    const { views: _views, ...rest } = full
    expect(initialCollectionState(make(rest)).view).toBeNull()
  })

  test('takes the view the defaults name', () => {
    const named = make({ ...full, defaults: { view: 'team' } })
    expect(initialCollectionState(named).view).toBe('team')
  })

  test('the saved view starts empty', () => {
    expect(initialCollectionState(full).savedViewId).toBeNull()
  })
})

describe('initialCollectionState: sort, filters and grouping', () => {
  const withDefaults = make({
    ...full,
    filters: { status: { options: ['open', 'closed'] } },
    labels: {
      columns: {
        title: 'Title',
        status: 'Status',
        owner: 'Owner',
        office: 'Office',
      },
      sorts: { newest: 'Newest' },
      filters: { status: 'Status' },
    },
    defaults: {
      sort: { id: 'newest', direction: 'desc' },
      filters: { status: 'open' },
      groupBy: 'status',
    },
  })

  test('take what the defaults declare', () => {
    const state = initialCollectionState(withDefaults)
    expect(state.sort).toEqual({ id: 'newest', direction: 'desc' })
    expect(state.filters).toEqual({ status: 'open' })
    expect(state.groupBy).toBe('status')
  })

  test('fall back to no sort, no filters and no grouping', () => {
    const state = initialCollectionState(full)
    expect(state.sort).toBeNull()
    expect(state.filters).toEqual({})
    expect(state.groupBy).toBeNull()
  })
})

describe('initialCollectionState: kanban grouping', () => {
  const kanban = make({
    ...full,
    layouts: { kanban: { groupBy: 'status' } },
    groupings: {
      status: { field: 'status', options: ['open'] },
      owner: { field: 'owner', options: ['ana'] },
    },
  })

  test('a kanban layout with no grouping default takes the kanban grouping', () => {
    const state = initialCollectionState(kanban)
    expect(state.layout).toBe('kanban')
    expect(state.groupBy).toBe('status')
  })

  test('a kanban layout keeps the grouping the defaults name', () => {
    const named = make({ ...kanban, defaults: { groupBy: 'owner' } })
    expect(initialCollectionState(named).groupBy).toBe('owner')
  })

  test('a layout other than kanban does not get a grouping', () => {
    const other = make({
      ...kanban,
      layouts: { list: true, kanban: { groupBy: 'status' } },
    })
    expect(initialCollectionState(other).groupBy).toBeNull()
  })
})

describe('initialCollectionState: visible columns', () => {
  test('are every column, in definition order, without a default', () => {
    expect(initialCollectionState(full).visibleColumns).toEqual([
      'title',
      'status',
      'owner',
      'office',
    ])
  })

  test('are the columns the defaults name', () => {
    const named = make({
      ...full,
      defaults: { visibleColumns: ['title', 'owner'] },
    })
    expect(initialCollectionState(named).visibleColumns).toEqual([
      'title',
      'owner',
    ])
  })
})

describe('initialCollectionState: density', () => {
  test('is medium without a default', () => {
    expect(initialCollectionState(full).density).toBe('medium')
  })

  test('is the density the defaults name', () => {
    const compact = make({ ...full, defaults: { density: 'compact' } })
    expect(initialCollectionState(compact).density).toBe('compact')
  })
})
