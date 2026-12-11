import { describe, expect, test } from 'bun:test'

import type {
  CollectionViewInput,
  CollectionViewType,
} from '../types/definition'
import { initialCollectionViewState } from './initial-collection-view-state'

interface Request {
  readonly id: string
  readonly title: string
}

const record = {
  type: {} as CollectionViewType<Request>,
  key: 'id',
  label: 'title',
} as const

function make<const D extends CollectionViewInput>(definition: D): D {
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

describe('initialCollectionViewState: fixed values', () => {
  test('a definition with no defaults starts clean on page 1', () => {
    expect(initialCollectionViewState(full)).toEqual({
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
      initialCollectionViewState({
        ...full,
        defaults: { showSubRecords: false },
      }).showSubRecords,
    ).toBe(false)
  })
})

describe('initialCollectionViewState: page size', () => {
  const paged = make({ ...full, pagination: true, pageSizes: [10, 20, 50] })

  test('starts at the first page size the definition offers', () => {
    expect(initialCollectionViewState(paged).pageSize).toBe(10)
  })

  test('takes pageSize from the defaults', () => {
    expect(
      initialCollectionViewState({ ...paged, defaults: { pageSize: 20 } })
        .pageSize,
    ).toBe(20)
  })
})

describe('initialCollectionViewState: layout', () => {
  test('takes the first layout in the order the definition declares them', () => {
    expect(initialCollectionViewState(full).layout).toBe('list')
    const reversed = make({
      ...full,
      layouts: { datatable: true, list: true },
    })
    expect(initialCollectionViewState(reversed).layout).toBe('datatable')
  })

  test('takes the layout the defaults name over the first one', () => {
    const named = make({
      ...full,
      defaults: { layout: 'datatable' },
    })
    expect(initialCollectionViewState(named).layout).toBe('datatable')
  })
})

describe('initialCollectionViewState: view', () => {
  test('is null when the definition shows every view', () => {
    const all = make({ ...full, views: { all: true, items: ['mine', 'team'] } })
    expect(initialCollectionViewState(all).view).toBeNull()
  })

  test('is the first view when the definition does not show every view', () => {
    expect(initialCollectionViewState(full).view).toBe('mine')
  })

  test('is null when the definition declares views without items and without all', () => {
    const empty = make({ ...full, views: { items: [] } })
    expect(initialCollectionViewState(empty).view).toBeNull()
  })

  test('is null when the definition declares no views', () => {
    const { views: _views, ...rest } = full
    expect(initialCollectionViewState(make(rest)).view).toBeNull()
  })

  test('takes the view the defaults name', () => {
    const named = make({ ...full, defaults: { view: 'team' } })
    expect(initialCollectionViewState(named).view).toBe('team')
  })

  test('the saved view starts empty', () => {
    expect(initialCollectionViewState(full).savedViewId).toBeNull()
  })
})

describe('initialCollectionViewState: sort, filters and grouping', () => {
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
    const state = initialCollectionViewState(withDefaults)
    expect(state.sort).toEqual({ id: 'newest', direction: 'desc' })
    expect(state.filters).toEqual({ status: 'open' })
    expect(state.groupBy).toBe('status')
  })

  test('fall back to no sort, no filters and no grouping', () => {
    const state = initialCollectionViewState(full)
    expect(state.sort).toBeNull()
    expect(state.filters).toEqual({})
    expect(state.groupBy).toBeNull()
  })
})

describe('initialCollectionViewState: kanban grouping', () => {
  const kanban = make({
    ...full,
    layouts: { kanban: { groupBy: 'status' } },
    groupings: {
      status: { field: 'status', options: ['open'] },
      owner: { field: 'owner', options: ['ana'] },
    },
  })

  test('a kanban layout with no grouping default takes the kanban grouping', () => {
    const state = initialCollectionViewState(kanban)
    expect(state.layout).toBe('kanban')
    expect(state.groupBy).toBe('status')
  })

  test('a kanban layout keeps the grouping the defaults name', () => {
    const named = make({ ...kanban, defaults: { groupBy: 'owner' } })
    expect(initialCollectionViewState(named).groupBy).toBe('owner')
  })

  test('a layout other than kanban does not get a grouping', () => {
    const other = make({
      ...kanban,
      layouts: { list: true, kanban: { groupBy: 'status' } },
    })
    expect(initialCollectionViewState(other).groupBy).toBeNull()
  })
})

describe('initialCollectionViewState: visible columns', () => {
  test('are every column, in definition order, without a default', () => {
    expect(initialCollectionViewState(full).visibleColumns).toEqual([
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
    expect(initialCollectionViewState(named).visibleColumns).toEqual([
      'title',
      'owner',
    ])
  })
})

describe('initialCollectionViewState: density', () => {
  test('is medium without a default', () => {
    expect(initialCollectionViewState(full).density).toBe('medium')
  })

  test('is the density the defaults name', () => {
    const compact = make({ ...full, defaults: { density: 'compact' } })
    expect(initialCollectionViewState(compact).density).toBe('compact')
  })
})
