import { describe, expect, test } from 'bun:test'

import type { CollectionDefinition, CollectionType } from '../types/definition'
import type { CollectionChangeOf, CollectionStateOf } from '../types/state'
import { nextCollectionState } from './next-collection-state'

interface Request {
  readonly id: string
  readonly title: string
  readonly status: string
  readonly kind: string
  readonly owner: string
}

const definition = {
  key: 'requests',
  record: {
    type: {} as CollectionType<Request>,
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true, kanban: { groupBy: 'status' }, list: true },
  views: { all: true, items: ['mine', 'team', 'archive'] },
  columns: [
    { id: 'title' },
    { id: 'status' },
    { id: 'owner', hideable: true },
    { id: 'office', hideable: true },
  ],
  sorts: ['newest', 'oldest'],
  filters: {
    status: { options: ['open', 'closed'] },
    kind: {
      options: {
        by: 'view',
        map: { mine: ['bug', 'task'], team: ['task'], archive: [] },
      },
    },
    tag: {
      multiple: true,
      options: {
        by: 'kind',
        map: { bug: ['ui', 'api'], task: ['chore'] },
      },
    },
    label: { multiple: true, options: 'labelsCatalog' },
  },
  groupings: {
    status: { field: 'status', options: ['open', 'closed'] },
    owner: { field: 'owner', options: 'people' },
  },
  selection: true,
  pagination: true,
  pageSizes: [10, 20, 50],
  defaults: {
    sort: { id: 'newest', direction: 'desc' },
    filters: { status: 'open' },
    visibleColumns: ['title', 'status', 'owner'],
  },
  labels: {
    columns: {
      title: 'Title',
      status: 'Status',
      owner: 'Owner',
      office: 'Office',
    },
    sorts: { newest: 'Newest', oldest: 'Oldest' },
    filters: { status: 'Status', kind: 'Kind', tag: 'Tag', label: 'Label' },
    views: { all: 'All', mine: 'Mine', team: 'Team', archive: 'Archive' },
  },
} as const satisfies CollectionDefinition

type State = CollectionStateOf<typeof definition>

const base: State = {
  layout: 'datatable',
  view: 'mine',
  savedViewId: 'saved-1',
  sort: { id: 'oldest', direction: 'asc' },
  filters: { status: 'closed' },
  groupBy: 'owner',
  collapsedGroupIds: ['ana'],
  visibleColumns: ['title', 'owner'],
  selectedIds: ['r1', 'r2'],
  page: 3,
  pageSize: 10,
  density: 'medium',
  expandedIds: ['r1'],
  showSubRecords: true,
}

function stateWith(overrides: Partial<State>): State {
  return { ...base, ...overrides }
}

describe('nextCollectionState: gestures that change two fields', () => {
  test('a view change drops the dependent filter and resets the page', () => {
    const start = stateWith({
      filters: { kind: 'bug', status: 'open' },
      page: 4,
    })
    const next = nextCollectionState(definition, start, {
      type: 'view',
      view: 'team',
    })
    expect(next.view).toBe('team')
    expect(next.filters).toEqual({ status: 'open' })
    expect(next.page).toBe(1)
  })

  test('a view change keeps a dependent filter value the new view still offers', () => {
    const start = stateWith({ filters: { kind: 'task' }, page: 4 })
    const next = nextCollectionState(definition, start, {
      type: 'view',
      view: 'team',
    })
    expect(next.filters).toEqual({ kind: 'task' })
    expect(next.page).toBe(1)
  })

  test('a view change to a view that offers no options keeps the value', () => {
    const start = stateWith({ filters: { kind: 'bug' } })
    const next = nextCollectionState(definition, start, {
      type: 'view',
      view: 'archive',
    })
    expect(next.filters).toEqual({ kind: 'bug' })
  })

  test('showing all views checks the dependent filter against every offered list', () => {
    const kept = nextCollectionState(
      definition,
      stateWith({ filters: { kind: 'bug' } }),
      { type: 'view', view: null },
    )
    expect(kept.filters).toEqual({ kind: 'bug' })
    const dropped = nextCollectionState(
      definition,
      stateWith({ filters: { kind: 'epic' } }),
      { type: 'view', view: null },
    )
    expect(dropped.filters).toEqual({})
  })

  test('a view change keeps a filter whose options come from a catalog', () => {
    const start = stateWith({ filters: { label: ['x', 'y'] } })
    const next = nextCollectionState(definition, start, {
      type: 'view',
      view: 'team',
    })
    expect(next.filters).toEqual({ label: ['x', 'y'] })
  })

  test('a view change clears the saved view', () => {
    const next = nextCollectionState(definition, base, {
      type: 'view',
      view: 'team',
    })
    expect(next.savedViewId).toBeNull()
  })

  test('picking the view that is already active still clears the saved view', () => {
    const next = nextCollectionState(definition, base, {
      type: 'view',
      view: 'mine',
    })
    expect(next).not.toBe(base)
    expect(next.savedViewId).toBeNull()
    expect(next.page).toBe(1)
  })

  test('picking the active view with no saved view and on page 1 changes nothing', () => {
    const start = stateWith({ savedViewId: null, page: 1 })
    expect(
      nextCollectionState(definition, start, {
        type: 'view',
        view: 'mine',
      }),
    ).toBe(start)
  })

  test('a view change keeps layout, sort, grouping and columns and clears the selection', () => {
    const next = nextCollectionState(definition, base, {
      type: 'view',
      view: 'team',
    })
    expect(next).toEqual({
      ...base,
      view: 'team',
      savedViewId: null,
      page: 1,
      selectedIds: [],
    })
  })

  test('choosing a saved view sets it, resets the page and keeps the view', () => {
    const next = nextCollectionState(definition, base, {
      type: 'savedView',
      savedViewId: 'saved-2',
    })
    expect(next).toEqual({
      ...base,
      savedViewId: 'saved-2',
      page: 1,
      selectedIds: [],
    })
  })

  test('leaving the saved view sets it to null and resets the page', () => {
    const next = nextCollectionState(definition, base, {
      type: 'savedView',
      savedViewId: null,
    })
    expect(next.savedViewId).toBeNull()
    expect(next.page).toBe(1)
    expect(next.view).toBe('mine')
  })

  test('a group by change empties the collapsed groups and resets the page', () => {
    const next = nextCollectionState(definition, base, {
      type: 'groupBy',
      groupBy: 'status',
    })
    expect(next.groupBy).toBe('status')
    expect(next.collapsedGroupIds).toEqual([])
    expect(next.page).toBe(1)
  })

  test('turning grouping off empties the collapsed groups too', () => {
    const next = nextCollectionState(definition, base, {
      type: 'groupBy',
      groupBy: null,
    })
    expect(next.groupBy).toBeNull()
    expect(next.collapsedGroupIds).toEqual([])
  })
})

describe('nextCollectionState: filters', () => {
  test('a filter change sets the value and resets the page', () => {
    const next = nextCollectionState(definition, base, {
      type: 'filter',
      filter: 'status',
      value: 'open',
    })
    expect(next.filters).toEqual({ status: 'open' })
    expect(next.page).toBe(1)
  })

  test.each([
    ['null', null],
    ['an empty string', ''],
    ['an empty list', []],
  ] as const)('%s removes the filter key', (_name, value) => {
    const next = nextCollectionState(
      definition,
      stateWith({ filters: { status: 'open', label: ['x'] } }),
      { type: 'filter', filter: 'status', value },
    )
    expect(next.filters).toEqual({ label: ['x'] })
    expect('status' in next.filters).toBe(false)
  })

  test('a list value is stored as a list', () => {
    const next = nextCollectionState(definition, base, {
      type: 'filter',
      filter: 'label',
      value: ['x', 'y'],
    })
    expect(next.filters).toEqual({ status: 'closed', label: ['x', 'y'] })
  })

  test('changing the parent filter drops a single dependent value that is no longer offered', () => {
    const start = stateWith({
      view: 'mine',
      filters: { kind: 'bug', tag: 'ui' },
    })
    const next = nextCollectionState(definition, start, {
      type: 'filter',
      filter: 'kind',
      value: 'task',
    })
    expect(next.filters).toEqual({ kind: 'task' })
  })

  test('changing the parent filter keeps the offered ids of a multiple dependent value', () => {
    const start = stateWith({
      filters: { kind: 'bug', tag: ['ui', 'chore'] },
    })
    const next = nextCollectionState(definition, start, {
      type: 'filter',
      filter: 'kind',
      value: 'task',
    })
    expect(next.filters).toEqual({ kind: 'task', tag: ['chore'] })
  })

  test('changing the parent filter drops a multiple dependent value when none is offered', () => {
    const start = stateWith({ filters: { kind: 'bug', tag: ['ui', 'api'] } })
    const next = nextCollectionState(definition, start, {
      type: 'filter',
      filter: 'kind',
      value: 'task',
    })
    expect(next.filters).toEqual({ kind: 'task' })
  })

  test('a parent with several values offers the union of their lists', () => {
    const start = stateWith({ filters: { tag: ['ui', 'chore', 'other'] } })
    const next = nextCollectionState(definition, start, {
      type: 'filter',
      filter: 'kind',
      value: ['bug', 'task'],
    })
    expect(next.filters).toEqual({
      kind: ['bug', 'task'],
      tag: ['ui', 'chore'],
    })
  })

  test('a parent that gets unset offers the union of every list', () => {
    const start = stateWith({
      filters: { kind: 'task', tag: ['chore', 'other'] },
    })
    const next = nextCollectionState(definition, start, {
      type: 'filter',
      filter: 'kind',
      value: null,
    })
    expect(next.filters).toEqual({ tag: ['chore'] })
  })

  test('a filter change leaves filters of unrelated parents alone', () => {
    const start = stateWith({ filters: { status: 'open', label: ['x'] } })
    const next = nextCollectionState(definition, start, {
      type: 'filter',
      filter: 'kind',
      value: 'task',
    })
    expect(next.filters).toEqual({ status: 'open', label: ['x'], kind: 'task' })
  })

  test('setting a filter to the value it already has changes nothing', () => {
    const start = stateWith({ page: 1 })
    expect(
      nextCollectionState(definition, start, {
        type: 'filter',
        filter: 'status',
        value: 'closed',
      }),
    ).toBe(start)
  })

  test('removing a filter that is not set changes nothing', () => {
    const start = stateWith({ page: 1 })
    expect(
      nextCollectionState(definition, start, {
        type: 'filter',
        filter: 'kind',
        value: null,
      }),
    ).toBe(start)
  })
})

describe('nextCollectionState: clear filters', () => {
  test('clear filters empties every filter and goes back to page 1', () => {
    const start = stateWith({
      filters: { status: 'open', kind: 'bug', label: ['x'] },
      page: 5,
    })
    const next = nextCollectionState(definition, start, {
      type: 'clearFilters',
    })
    expect(next.filters).toEqual({})
    expect(next.page).toBe(1)
  })

  test('clear filters keeps view, saved view, sort and grouping and clears the selection', () => {
    const next = nextCollectionState(definition, base, {
      type: 'clearFilters',
    })
    expect(next).toEqual({ ...base, filters: {}, page: 1, selectedIds: [] })
  })

  test('clear filters with no filter set and on page 1 changes nothing', () => {
    const start = stateWith({ filters: {}, page: 1 })
    expect(
      nextCollectionState(definition, start, { type: 'clearFilters' }),
    ).toBe(start)
  })
})

describe('nextCollectionState: reset settings', () => {
  const start = stateWith({
    layout: 'list',
    sort: { id: 'oldest', direction: 'asc' },
    filters: { kind: 'bug' },
    groupBy: 'owner',
    collapsedGroupIds: ['ana', 'bia'],
    visibleColumns: ['title'],
    page: 6,
    pageSize: 50,
    density: 'comfortable',
    showSubRecords: false,
  })

  test('brings sort, filters, grouping, columns, page size and density back to their initial values', () => {
    const next = nextCollectionState(definition, start, {
      type: 'resetSettings',
    })
    expect(next.sort).toEqual({ id: 'newest', direction: 'desc' })
    expect(next.filters).toEqual({ status: 'open' })
    expect(next.groupBy).toBeNull()
    expect(next.visibleColumns).toEqual(['title', 'status', 'owner'])
    expect(next.pageSize).toBe(10)
    expect(next.density).toBe('medium')
    expect(next.showSubRecords).toBe(true)
  })

  test('keeps the expanded records', () => {
    expect(
      nextCollectionState(definition, start, { type: 'resetSettings' })
        .expandedIds,
    ).toEqual(['r1'])
  })

  test('empties the collapsed groups and goes back to page 1', () => {
    const next = nextCollectionState(definition, start, {
      type: 'resetSettings',
    })
    expect(next.collapsedGroupIds).toEqual([])
    expect(next.page).toBe(1)
  })

  test('keeps view, saved view and layout', () => {
    const next = nextCollectionState(definition, start, {
      type: 'resetSettings',
    })
    expect(next.view).toBe(start.view)
    expect(next.savedViewId).toBe(start.savedViewId)
    expect(next.layout).toBe('list')
  })

  test('clears the selection', () => {
    const next = nextCollectionState(definition, start, {
      type: 'resetSettings',
    })
    expect(next.selectedIds).toEqual([])
  })

  test('a state that already holds the initial settings on page 1 changes nothing', () => {
    const initial = stateWith({
      sort: { id: 'newest', direction: 'desc' },
      filters: { status: 'open' },
      groupBy: null,
      collapsedGroupIds: [],
      visibleColumns: ['title', 'status', 'owner'],
      page: 1,
    })
    expect(
      nextCollectionState(definition, initial, { type: 'resetSettings' }),
    ).toBe(initial)
  })
})

describe('nextCollectionState: layout', () => {
  const switchTo = (
    state: typeof base,
    layout: 'datatable' | 'kanban' | 'list',
  ) => nextCollectionState(definition, state, { type: 'layout', layout })

  test('sets the layout and keeps view, filters, sort, selection and page', () => {
    const start = stateWith({ groupBy: null, collapsedGroupIds: [] })
    expect(switchTo(start, 'list')).toEqual({
      ...start,
      layout: 'list',
      layoutGroupBy: { datatable: null },
    })
  })

  test('a layout with no grouping has none again after the kanban', () => {
    const start = stateWith({ groupBy: null, collapsedGroupIds: [] })
    const back = switchTo(switchTo(start, 'kanban'), 'datatable')
    expect(back.layout).toBe('datatable')
    expect(back.groupBy).toBeNull()
  })

  test('each layout gets back the grouping picked in it', () => {
    const table = stateWith({ groupBy: 'owner' })
    const kanban = nextCollectionState(definition, switchTo(table, 'kanban'), {
      type: 'groupBy',
      groupBy: 'owner',
    })
    const list = switchTo(kanban, 'list')
    expect(list.groupBy).toBeNull()
    expect(switchTo(list, 'kanban').groupBy).toBe('owner')
    expect(switchTo(list, 'datatable').groupBy).toBe('owner')
  })

  test('a switch to another grouping forgets the collapsed groups', () => {
    const start = stateWith({ groupBy: 'owner', collapsedGroupIds: ['ana'] })
    expect(switchTo(start, 'list').collapsedGroupIds).toEqual([])
  })

  test('reset settings forgets the grouping of every layout', () => {
    const kanban = switchTo(stateWith({ groupBy: 'owner' }), 'kanban')
    const reset = nextCollectionState(definition, kanban, {
      type: 'resetSettings',
    })
    expect(switchTo(reset, 'datatable').groupBy).toBeNull()
  })

  test('kanban without a grouping takes the grouping the kanban layout declares', () => {
    const start = stateWith({ groupBy: null, collapsedGroupIds: [] })
    const next = nextCollectionState(definition, start, {
      type: 'layout',
      layout: 'kanban',
    })
    expect(next.layout).toBe('kanban')
    expect(next.groupBy).toBe('status')
  })

  test('kanban does not take the grouping of the layout it replaces', () => {
    expect(base.groupBy).toBe('owner')
    expect(switchTo(base, 'kanban').groupBy).toBe('status')
  })

  test('a layout not opened yet starts on the default grouping of the definition', () => {
    const grouped = { ...definition, defaults: { groupBy: 'owner' } } as const
    const next = nextCollectionState(
      grouped,
      stateWith({ groupBy: null }) as never,
      { type: 'layout', layout: 'list' } as never,
    ) as { groupBy: string | null }
    expect(next.groupBy).toBe('owner')
  })

  test('a layout other than kanban does not invent a grouping', () => {
    const start = stateWith({ groupBy: null })
    const next = nextCollectionState(definition, start, {
      type: 'layout',
      layout: 'list',
    })
    expect(next.groupBy).toBeNull()
  })

  test('choosing the active layout changes nothing', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'layout',
        layout: 'datatable',
      }),
    ).toBe(base)
  })

  test('in the kanban, no grouping falls back to the grouping the kanban layout declares', () => {
    const start = stateWith({ layout: 'kanban', page: 4 })
    const next = nextCollectionState(definition, start, {
      type: 'groupBy',
      groupBy: null,
    })
    expect(next.groupBy).toBe('status')
    expect(next.collapsedGroupIds).toEqual([])
    expect(next.page).toBe(1)
  })

  test('in the kanban already grouped by its own grouping, no grouping changes nothing', () => {
    const start = stateWith({ layout: 'kanban', groupBy: 'status' })
    expect(
      nextCollectionState(definition, start, {
        type: 'groupBy',
        groupBy: null,
      }),
    ).toBe(start)
  })

  test('outside the kanban, no grouping clears the grouping', () => {
    const next = nextCollectionState(definition, base, {
      type: 'groupBy',
      groupBy: null,
    })
    expect(next.groupBy).toBeNull()
  })
})

describe('nextCollectionState: sort', () => {
  test('a sort change sets the sort and resets the page', () => {
    const next = nextCollectionState(definition, base, {
      type: 'sort',
      sort: { id: 'newest', direction: 'asc' },
    })
    expect(next.sort).toEqual({ id: 'newest', direction: 'asc' })
    expect(next.page).toBe(1)
  })

  test('clearing the sort sets it to null', () => {
    const next = nextCollectionState(definition, base, {
      type: 'sort',
      sort: null,
    })
    expect(next.sort).toBeNull()
  })

  test('the same sort in a new object on page 1 changes nothing', () => {
    const start = stateWith({ page: 1 })
    expect(
      nextCollectionState(definition, start, {
        type: 'sort',
        sort: { id: 'oldest', direction: 'asc' },
      }),
    ).toBe(start)
  })
})

describe('nextCollectionState: collapsed groups', () => {
  test('collapsing adds the group id', () => {
    const next = nextCollectionState(definition, base, {
      type: 'collapseGroup',
      groupId: 'bia',
      collapsed: true,
    })
    expect(next.collapsedGroupIds).toEqual(['ana', 'bia'])
  })

  test('collapsing a group that is already collapsed changes nothing', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'collapseGroup',
        groupId: 'ana',
        collapsed: true,
      }),
    ).toBe(base)
  })

  test('expanding removes the group id', () => {
    const next = nextCollectionState(definition, base, {
      type: 'collapseGroup',
      groupId: 'ana',
      collapsed: false,
    })
    expect(next.collapsedGroupIds).toEqual([])
  })

  test('expanding a group that is not collapsed changes nothing', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'collapseGroup',
        groupId: 'bia',
        collapsed: false,
      }),
    ).toBe(base)
  })

  test('collapsing a group keeps the page and everything else', () => {
    const next = nextCollectionState(definition, base, {
      type: 'collapseGroup',
      groupId: 'bia',
      collapsed: true,
    })
    expect(next).toEqual({ ...base, collapsedGroupIds: ['ana', 'bia'] })
  })
})

describe('nextCollectionState: visible columns, selection and page', () => {
  test('visible columns keep known ids only, once each, in definition order', () => {
    const next = nextCollectionState(definition, base, {
      type: 'visibleColumns',
      visibleColumns: ['owner', 'nope' as never, 'title', 'owner'],
    })
    expect(next.visibleColumns).toEqual(['title', 'owner'])
  })

  test('the same visible columns in another order change nothing', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'visibleColumns',
        visibleColumns: ['owner', 'title'],
      }),
    ).toBe(base)
  })

  test('select sets the selected ids without repeats', () => {
    const next = nextCollectionState(definition, base, {
      type: 'select',
      selectedIds: ['r3', 'r4', 'r3'],
    })
    expect(next.selectedIds).toEqual(['r3', 'r4'])
  })

  test('select keeps the page', () => {
    const next = nextCollectionState(definition, base, {
      type: 'select',
      selectedIds: [],
      cause: 'action',
    })
    expect(next.selectedIds).toEqual([])
    expect(next.page).toBe(3)
  })

  test('selecting the same ids changes nothing', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'select',
        selectedIds: ['r1', 'r2'],
      }),
    ).toBe(base)
  })

  test('a page change sets the page', () => {
    const next = nextCollectionState(definition, base, {
      type: 'page',
      page: 7,
    })
    expect(next).toEqual({ ...base, page: 7, selectedIds: [] })
  })

  test.each([0, -4])('page %d is floored at 1', (page) => {
    const next = nextCollectionState(definition, base, {
      type: 'page',
      page,
    })
    expect(next.page).toBe(1)
  })

  test('asking for page 0 while on page 1 changes nothing', () => {
    const start = stateWith({ page: 1 })
    expect(
      nextCollectionState(definition, start, { type: 'page', page: 0 }),
    ).toBe(start)
  })

  test('the same page changes nothing', () => {
    expect(
      nextCollectionState(definition, base, { type: 'page', page: 3 }),
    ).toBe(base)
  })
})

describe('nextCollectionState: page size', () => {
  test('sets the page size and goes back to page 1', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'pageSize',
        pageSize: 20,
      }),
    ).toEqual({ ...base, pageSize: 20, page: 1, selectedIds: [] })
  })

  test('the size on screen changes nothing', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'pageSize',
        pageSize: 10,
      }),
    ).toBe(base)
  })

  test('a size the definition does not offer changes nothing', () => {
    const unoffered = {
      type: 'pageSize',
      pageSize: 30,
    } as unknown as CollectionChangeOf<typeof definition>
    expect(nextCollectionState(definition, base, unoffered)).toBe(base)
  })
})

describe('nextCollectionState: density', () => {
  test('sets the density and keeps the page, the selection and every other field', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'density',
        density: 'compact',
      }),
    ).toEqual({ ...base, density: 'compact' })
  })

  test('the density on screen changes nothing', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'density',
        density: 'medium',
      }),
    ).toBe(base)
  })
})

describe('nextCollectionState: expanded records', () => {
  test('expanding a record adds its id and keeps the page, the selection and every other field', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'expand',
        id: 'r2',
        expanded: true,
      }),
    ).toEqual({ ...base, expandedIds: ['r1', 'r2'] })
  })

  test('collapsing a record removes its id', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'expand',
        id: 'r1',
        expanded: false,
      }),
    ).toEqual({ ...base, expandedIds: [] })
  })

  test('expanding an expanded record changes nothing', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'expand',
        id: 'r1',
        expanded: true,
      }),
    ).toBe(base)
  })

  test('collapsing a collapsed record changes nothing', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'expand',
        id: 'r9',
        expanded: false,
      }),
    ).toBe(base)
  })
})

describe('nextCollectionState: show sub-records', () => {
  test('hiding the sub-records keeps the page, the selection and the expanded records', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'showSubRecords',
        showSubRecords: false,
      }),
    ).toEqual({ ...base, showSubRecords: false })
  })

  test('the value on screen changes nothing', () => {
    expect(
      nextCollectionState(definition, base, {
        type: 'showSubRecords',
        showSubRecords: true,
      }),
    ).toBe(base)
  })
})

describe('nextCollectionState: purity', () => {
  test('never writes to the state it receives', () => {
    const start = Object.freeze(
      stateWith({
        filters: Object.freeze({ kind: 'bug' }),
        collapsedGroupIds: Object.freeze(['ana'] as const),
        selectedIds: Object.freeze(['r1'] as const),
        visibleColumns: Object.freeze(['title', 'owner'] as const),
      }),
    ) as State
    const before = structuredClone(start)
    for (const change of [
      { type: 'view', view: 'team' },
      { type: 'filter', filter: 'status', value: 'open' },
      { type: 'clearFilters' },
      { type: 'resetSettings' },
      { type: 'collapseGroup', groupId: 'bia', collapsed: true },
      { type: 'select', selectedIds: ['r2'] },
    ] as const) {
      nextCollectionState(definition, start, change)
    }
    expect(start).toEqual(before)
  })
})

describe('nextCollectionState: selection is one page', () => {
  const clearing = [
    ['page', { type: 'page', page: 7 }],
    ['pageSize', { type: 'pageSize', pageSize: 50 }],
    ['view', { type: 'view', view: 'team' }],
    ['savedView', { type: 'savedView', savedViewId: 'saved-2' }],
    ['sort', { type: 'sort', sort: { id: 'newest', direction: 'asc' } }],
    ['filter', { type: 'filter', filter: 'status', value: 'open' }],
    ['clearFilters', { type: 'clearFilters' }],
    ['resetSettings', { type: 'resetSettings' }],
    ['groupBy', { type: 'groupBy', groupBy: 'status' }],
  ] as const

  const keeping = [
    ['layout', { type: 'layout', layout: 'list' }],
    [
      'collapseGroup',
      { type: 'collapseGroup', groupId: 'bia', collapsed: true },
    ],
    ['visibleColumns', { type: 'visibleColumns', visibleColumns: ['title'] }],
  ] as const

  test.each(clearing)('%s clears the selected ids', (_name, change) => {
    const next = nextCollectionState(definition, base, change)
    expect(next).not.toBe(base)
    expect(next.selectedIds).toEqual([])
  })

  test.each(keeping)('%s keeps the selected ids', (_name, change) => {
    const next = nextCollectionState(definition, base, change)
    expect(next).not.toBe(base)
    expect(next.selectedIds).toEqual(base.selectedIds)
  })

  test('select sets the selection it is given and keeps the page', () => {
    const next = nextCollectionState(definition, base, {
      type: 'select',
      selectedIds: ['r1', 'r2', 'r3'],
    })
    expect(next).toEqual({ ...base, selectedIds: ['r1', 'r2', 'r3'] })
  })

  test.each([
    ['page', { type: 'page', page: 3 }],
    ['pageSize', { type: 'pageSize', pageSize: 10 }],
    ['sort', { type: 'sort', sort: { id: 'oldest', direction: 'asc' } }],
    ['filter', { type: 'filter', filter: 'status', value: 'closed' }],
    ['groupBy', { type: 'groupBy', groupBy: 'owner' }],
  ] as const)(
    'a %s gesture that changes nothing keeps the selection and returns the same object',
    (_name, change) => {
      const start = stateWith({ page: 3, collapsedGroupIds: [] })
      const next = nextCollectionState(definition, start, change)
      expect(next).toBe(start)
      expect(next.selectedIds).toEqual(['r1', 'r2'])
    },
  )

  test('clearFilters with no filter set keeps the selection and returns the same object', () => {
    const start = stateWith({ filters: {}, page: 1 })
    expect(
      nextCollectionState(definition, start, { type: 'clearFilters' }),
    ).toBe(start)
  })

  test('resetSettings on initial settings keeps the selection and returns the same object', () => {
    const initial = stateWith({
      sort: { id: 'newest', direction: 'desc' },
      filters: { status: 'open' },
      groupBy: null,
      collapsedGroupIds: [],
      visibleColumns: ['title', 'status', 'owner'],
      page: 1,
    })
    expect(
      nextCollectionState(definition, initial, { type: 'resetSettings' }),
    ).toBe(initial)
  })

  test('view and savedView that change nothing keep the selection and return the same object', () => {
    const start = stateWith({ savedViewId: null, page: 1 })
    expect(
      nextCollectionState(definition, start, {
        type: 'view',
        view: 'mine',
      }),
    ).toBe(start)
    expect(
      nextCollectionState(definition, start, {
        type: 'savedView',
        savedViewId: null,
      }),
    ).toBe(start)
  })
})
