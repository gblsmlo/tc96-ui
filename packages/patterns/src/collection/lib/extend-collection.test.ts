import { describe, expect, test } from 'bun:test'

import type { CollectionDefinition, CollectionType } from '../types/definition'
import { extendCollection } from './extend-collection'

interface Request {
  readonly id: string
  readonly title: string
}

interface Extension {
  readonly change?: object
  readonly remove?: object
  readonly add?: object
}

const extend = extendCollection as unknown as (
  view: CollectionDefinition,
  extension: Extension,
) => CollectionDefinition

const base = {
  key: 'requests',
  record: {
    type: {} as CollectionType<Request>,
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true, kanban: { groupBy: 'status' }, list: true },
  views: { all: true, items: ['mine', 'team', 'late'], saved: true },
  columns: [
    { id: 'title', size: 320, grow: true },
    { id: 'status', size: 120, loading: 'badge' },
    { id: 'owner', hideable: true },
    { id: 'age', sort: 'newest' },
  ],
  sorts: ['newest', 'oldest', 'name'],
  filters: {
    status: { options: ['open', 'closed'] },
    kind: {
      options: { by: 'view', map: { mine: ['bug'], team: ['task'] } },
    },
    tag: { options: { by: 'kind', map: { bug: ['ui'] } } },
    label: { options: 'labelsCatalog' },
  },
  groupings: {
    status: { field: 'status', options: ['open', 'closed'] },
    owner: { field: 'owner', options: 'people' },
  },
  actions: {
    open: { on: ['row', 'selection'], max: 1 },
    markRead: { on: ['row', 'selection'] },
  },
  edits: ['read'],
  selection: true,
  pagination: true,
  texts: {
    retry: 'Again',
    savedViews: { create: 'New saved view' },
    note: 'x',
  },
  defaults: {
    layout: 'datatable',
    view: 'mine',
    sort: { id: 'oldest', direction: 'asc' },
    filters: { status: 'open', tag: 'ui' },
    visibleColumns: ['title', 'owner'],
  },
  labels: {
    columns: { title: 'Title', status: 'Status', owner: 'Owner', age: 'Age' },
    sorts: { newest: 'Newest', oldest: 'Oldest', name: 'Name' },
    filters: { status: 'Status', kind: 'Kind', tag: 'Tag', label: 'Label' },
    options: { status: { open: 'Open', closed: 'Closed' }, tag: { ui: 'UI' } },
    groupings: { status: 'Status', owner: 'Owner' },
    actions: { open: 'Open', markRead: 'Mark as read' },
    views: { all: 'All', mine: 'Mine', team: 'Team', late: 'Late' },
  },
} as const satisfies CollectionDefinition

function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value)
    for (const child of Object.values(value)) deepFreeze(child)
  }
  return value
}

function messageOf(extension: Extension): string {
  try {
    extend(base, extension)
  } catch (error) {
    return error instanceof Error ? error.message : String(error)
  }
  return ''
}

function columnIds(view: CollectionDefinition): string[] {
  return view.columns.map((column) => column.id)
}

function addedOf(view: CollectionDefinition) {
  return (
    view as unknown as {
      __added?: { columns: readonly string[]; actions: readonly string[] }
    }
  ).__added
}

describe('extendCollection: never mutates the original', () => {
  test('a deep-frozen base is equal before and after an extension that touches every member', () => {
    const frozen = deepFreeze(structuredClone(base)) as CollectionDefinition
    const before = structuredClone(frozen)
    const result = extend(frozen, {
      change: {
        columns: { title: { size: 280 } },
        filters: { status: { multiple: true } },
        actions: { open: { icon: 'x' } },
        labels: {
          columns: { title: 'Name' },
          options: { status: { open: 'On' } },
        },
        texts: { retry: 'Retry', savedViews: { rename: 'Rename it' } },
        defaults: { view: 'team' },
      },
      remove: {
        columns: ['owner'],
        sorts: ['name'],
        filters: ['tag'],
        groupings: ['owner'],
        actions: ['markRead'],
        views: ['late'],
        layouts: ['list'],
      },
      add: {
        columns: [{ id: 'office', after: 'title' }],
        sorts: ['office'],
        filters: { office: { options: ['a'] } },
        actions: { archive: { on: ['row', 'selection'] } },
        views: ['soon'],
        labels: {
          columns: { office: 'Office' },
          sorts: { office: 'Office' },
          filters: { office: 'Office' },
          actions: { archive: 'Archive' },
        },
      },
    })
    expect(frozen).toEqual(before)
    expect(result).not.toBe(frozen)
  })

  test('extending twice from the same base gives two independent results', () => {
    const first = extend(base, {
      change: { columns: { title: { size: 100 } } },
    })
    const second = extend(base, {
      change: { columns: { title: { size: 200 } } },
    })
    expect(first.columns[0]).toMatchObject({ id: 'title', size: 100 })
    expect(second.columns[0]).toMatchObject({ id: 'title', size: 200 })
    expect(base.columns[0].size).toBe(320)
  })

  test('keeps every member the extension does not touch', () => {
    const result = extend(base, {
      change: { columns: { title: { size: 280 } } },
    })
    expect(result.key).toBe('requests')
    expect(result.record).toEqual(base.record)
    expect(result.selection).toBe(true)
    expect(result.pagination).toBe(true)
    expect(result.edits).toEqual(['read'])
    expect(result.groupings).toEqual(base.groupings)
    expect(result.layouts).toEqual(base.layouts)
  })
})

describe('extendCollection: change', () => {
  test('merges a column patch into the column and keeps the rest of it', () => {
    const result = extend(base, {
      change: { columns: { status: { size: 90 } } },
    })
    expect(result.columns.find((column) => column.id === 'status')).toEqual({
      id: 'status',
      size: 90,
      loading: 'badge',
    })
  })

  test('changes the sort of a column header', () => {
    const view = extend(base, {
      change: { columns: { title: { sort: 'name' } } },
    })
    expect(view.columns[0]).toEqual({
      id: 'title',
      size: 320,
      grow: true,
      sort: 'name',
    })
  })

  test('throws when a changed column sort is not a sort', () => {
    expect(
      messageOf({ change: { columns: { title: { sort: 'title' } } } }),
    ).toMatch(/^extendCollection: columns\.title\.sort/)
  })

  test('changing the size leaves grow alone and changing grow leaves the size alone', () => {
    const resized = extend(base, {
      change: { columns: { title: { size: 280 } } },
    })
    expect(resized.columns[0]).toEqual({ id: 'title', size: 280, grow: true })
    const grown = extend(base, {
      change: { columns: { title: { grow: false } } },
    })
    expect(grown.columns[0]).toEqual({ id: 'title', size: 320, grow: false })
  })

  test('keeps the column order', () => {
    const result = extend(base, {
      change: { columns: { owner: { hideable: false } } },
    })
    expect(columnIds(result)).toEqual(['title', 'status', 'owner', 'age'])
  })

  test('merges a filter patch into the filter and keeps the rest of it', () => {
    const result = extend(base, {
      change: { filters: { status: { multiple: true } } },
    })
    expect(result.filters?.status).toEqual({
      options: ['open', 'closed'],
      multiple: true,
    })
  })

  test('merges an action patch into the action and keeps the rest of it', () => {
    const result = extend(base, {
      change: { actions: { open: { icon: 'door' } } },
    })
    expect(result.actions?.open).toEqual({
      on: ['row', 'selection'],
      max: 1,
      icon: 'door',
    })
  })

  test('deep-merges labels and keeps the ones it does not name', () => {
    const result = extend(base, {
      change: {
        labels: {
          columns: { title: 'Name' },
          options: { status: { open: 'On' } },
        },
      },
    })
    expect(result.labels.columns).toEqual({
      title: 'Name',
      status: 'Status',
      owner: 'Owner',
      age: 'Age',
    })
    expect(result.labels.options?.status).toEqual({
      open: 'On',
      closed: 'Closed',
    })
    expect(result.labels.options?.tag).toEqual({ ui: 'UI' })
  })

  test('deep-merges texts and keeps the ones it does not name', () => {
    const result = extend(base, {
      change: {
        texts: { loading: 'Wait', savedViews: { rename: 'Rename it' } },
      },
    })
    expect(result.texts).toEqual({
      retry: 'Again',
      note: 'x',
      loading: 'Wait',
      savedViews: { create: 'New saved view', rename: 'Rename it' },
    })
  })

  test('keeps every text when the extension changes none', () => {
    const result = extend(base, { remove: { columns: ['owner'] } })
    expect(result.texts).toEqual(base.texts)
  })

  test('shallow-merges defaults and keeps the ones it does not name', () => {
    const result = extend(base, {
      change: { defaults: { view: 'team' } },
    })
    expect(result.defaults).toEqual({
      ...base.defaults,
      view: 'team',
    })
  })

  test('changes the default density', () => {
    const result = extend(base, {
      change: { defaults: { density: 'compact' } },
    })
    expect(result.defaults?.density).toBe('compact')
  })

  test('changes the default page size', () => {
    const result = extend(
      { ...base, pageSizes: [10, 20, 50] },
      { change: { defaults: { pageSize: 50 } } },
    )
    expect(result.defaults?.pageSize).toBe(50)
  })

  test('replaces a default that is an object instead of merging it', () => {
    const result = extend(base, {
      change: { defaults: { sort: { id: 'newest', direction: 'desc' } } },
    })
    expect(result.defaults?.sort).toEqual({ id: 'newest', direction: 'desc' })
  })

  test('accepts text keys the base definition declares and the pattern ships', () => {
    expect(() =>
      extend(base, {
        change: {
          texts: {
            note: 'y',
            retry: 'Retry',
            layouts: { kanban: 'Board' },
            selectedCount: { one: '{count} chosen', other: '{count} chosen' },
          },
        },
      }),
    ).not.toThrow()
  })
})

describe('extendCollection: remove', () => {
  test('drops a column and its label', () => {
    const result = extend(base, { remove: { columns: ['owner'] } })
    expect(columnIds(result)).toEqual(['title', 'status', 'age'])
    expect(result.labels.columns).toEqual({
      title: 'Title',
      status: 'Status',
      age: 'Age',
    })
  })

  test('drops a removed column from the default visible columns', () => {
    const result = extend(base, { remove: { columns: ['owner'] } })
    expect(result.defaults?.visibleColumns).toEqual(['title'])
  })

  test('drops a sort and its label', () => {
    const result = extend(base, { remove: { sorts: ['name'] } })
    expect(result.sorts).toEqual(['newest', 'oldest'])
    expect(result.labels.sorts).toEqual({ newest: 'Newest', oldest: 'Oldest' })
  })

  test('drops a filter with its label, its option labels and its default value', () => {
    const result = extend(base, { remove: { filters: ['tag'] } })
    expect(Object.keys(result.filters ?? {})).toEqual([
      'status',
      'kind',
      'label',
    ])
    expect(result.labels.filters).toEqual({
      status: 'Status',
      kind: 'Kind',
      label: 'Label',
    })
    expect(result.labels.options).toEqual({
      status: { open: 'Open', closed: 'Closed' },
    })
    expect(result.defaults?.filters).toEqual({ status: 'open' })
  })

  test('drops the any-value label of a filter it removes', () => {
    const result = extend(base, {
      change: {
        labels: { anyValue: { status: 'Any status', tag: 'Any tag' } },
      },
      remove: { filters: ['tag'] },
    })
    expect(result.labels.anyValue).toEqual({ status: 'Any status' })
  })

  test('drops a grouping with its label', () => {
    const result = extend(base, { remove: { groupings: ['owner'] } })
    expect(Object.keys(result.groupings ?? {})).toEqual(['status'])
    expect(result.labels.groupings).toEqual({ status: 'Status' })
  })

  test('drops an action with its label', () => {
    const result = extend(base, { remove: { actions: ['markRead'] } })
    expect(Object.keys(result.actions ?? {})).toEqual(['open'])
    expect(result.labels.actions).toEqual({ open: 'Open' })
  })

  test('drops a view with its label', () => {
    const result = extend(base, { remove: { views: ['late'] } })
    expect(result.views?.items).toEqual(['mine', 'team'])
    expect(result.labels.views).toEqual({
      all: 'All',
      mine: 'Mine',
      team: 'Team',
    })
  })

  test('drops a layout', () => {
    const result = extend(base, { remove: { layouts: ['list'] } })
    expect(Object.keys(result.layouts)).toEqual(['datatable', 'kanban'])
  })

  test('throws when it removes the view the defaults name', () => {
    expect(messageOf({ remove: { views: ['mine'] } })).toMatch(
      /^extendCollection: .*mine/,
    )
  })

  test('throws when it removes the layout the defaults name', () => {
    expect(messageOf({ remove: { layouts: ['datatable'] } })).toMatch(
      /^extendCollection: .*datatable/,
    )
  })

  test('throws when it removes the filter another filter takes its options from', () => {
    expect(messageOf({ remove: { filters: ['kind'] } })).toMatch(
      /^extendCollection: .*kind/,
    )
  })

  test('throws when it removes the sort the defaults name', () => {
    expect(messageOf({ remove: { sorts: ['oldest'] } })).toMatch(
      /^extendCollection: .*oldest/,
    )
  })

  test('throws when it removes the sort a column header uses', () => {
    expect(messageOf({ remove: { sorts: ['newest'] } })).toMatch(
      /^extendCollection: remove\.sorts\.newest: a column header sorts by this one/,
    )
  })

  test('drops a sort once the column whose header uses it goes too', () => {
    const view = extend(base, {
      remove: { columns: ['age'], sorts: ['newest'] },
    })
    expect(view.sorts).toEqual(['oldest', 'name'])
  })

  test('throws when it removes the grouping the kanban layout uses', () => {
    expect(messageOf({ remove: { groupings: ['status'] } })).toMatch(
      /^extendCollection: .*status/,
    )
  })
})

describe('extendCollection: add', () => {
  const addedColumnsAndMore = () =>
    extend(base, {
      add: {
        columns: [
          { id: 'office', after: 'title', grow: true },
          { id: 'region' },
        ],
        sorts: ['region'],
        filters: { region: { options: ['north', 'south'] } },
        actions: { archive: { on: ['row', 'selection'] } },
        views: ['soon'],
        labels: {
          columns: { office: 'Office', region: 'Region' },
          sorts: { region: 'Region' },
          filters: { region: 'Region' },
          actions: { archive: 'Archive' },
        },
      },
    })

  test('inserts a column right after the column it names and the others at the end', () => {
    const added = addedColumnsAndMore()
    expect(columnIds(added)).toEqual([
      'title',
      'office',
      'status',
      'owner',
      'age',
      'region',
    ])
  })

  test('stores the added column without its after', () => {
    const added = addedColumnsAndMore()
    const office = added.columns.find((column) => column.id === 'office')
    expect(office).toEqual({ id: 'office', grow: true })
    expect(office && 'after' in office).toBe(false)
  })

  test('adds the sort, the filter, the action and the view with their labels', () => {
    const added = addedColumnsAndMore()
    expect(added.sorts).toEqual(['newest', 'oldest', 'name', 'region'])
    expect(added.filters?.region).toEqual({ options: ['north', 'south'] })
    expect(added.actions?.archive).toEqual({ on: ['row', 'selection'] })
    expect(added.views?.items).toEqual(['mine', 'team', 'late', 'soon'])
    expect(added.labels.columns).toMatchObject({
      office: 'Office',
      region: 'Region',
    })
    expect(added.labels.sorts).toMatchObject({ region: 'Region' })
    expect(added.labels.filters).toMatchObject({ region: 'Region' })
    expect(added.labels.actions).toMatchObject({ archive: 'Archive' })
  })

  test('remembers the added column and action ids', () => {
    const added = addedColumnsAndMore()
    expect(addedOf(added)?.columns).toEqual(['office', 'region'])
    expect(addedOf(added)?.actions).toEqual(['archive'])
  })

  test('accumulates the added ids across chained extensions', () => {
    const added = addedColumnsAndMore()
    const chained = extend(added, {
      add: {
        columns: [{ id: 'team' }],
        actions: { pin: { on: 'selection' } },
        labels: { columns: { team: 'Team' }, actions: { pin: 'Pin' } },
      },
    })
    expect([...(addedOf(chained)?.columns ?? [])].sort()).toEqual([
      'office',
      'region',
      'team',
    ])
    expect([...(addedOf(chained)?.actions ?? [])].sort()).toEqual([
      'archive',
      'pin',
    ])
  })

  test('adds a column after one that was added by an earlier extension', () => {
    const added = addedColumnsAndMore()
    const chained = extend(added, {
      add: {
        columns: [{ id: 'team', after: 'office' }],
        labels: { columns: { team: 'Team' } },
      },
    })
    expect(columnIds(chained).slice(0, 3)).toEqual(['title', 'office', 'team'])
  })

  test('throws when an added column id already exists', () => {
    expect(
      messageOf({
        add: {
          columns: [{ id: 'title' }],
          labels: { columns: { title: 'Title' } },
        },
      }),
    ).toMatch(/^extendCollection: .*title/)
  })

  test('throws when an added sort id already exists', () => {
    expect(
      messageOf({
        add: { sorts: ['newest'], labels: { sorts: { newest: 'N' } } },
      }),
    ).toMatch(/^extendCollection: .*newest/)
  })

  test('throws when an added filter id already exists', () => {
    expect(
      messageOf({
        add: {
          filters: { status: { options: ['x'] } },
          labels: { filters: { status: 'S' } },
        },
      }),
    ).toMatch(/^extendCollection: .*status/)
  })

  test('throws when an added action id already exists', () => {
    expect(
      messageOf({
        add: {
          actions: { open: { on: 'selection' } },
          labels: { actions: { open: 'O' } },
        },
      }),
    ).toMatch(/^extendCollection: .*open/)
  })

  test('throws when an added view id already exists', () => {
    expect(messageOf({ add: { views: ['mine'] } })).toMatch(
      /^extendCollection: .*mine/,
    )
  })

  test('throws when an added column goes after a column that is removed', () => {
    expect(
      messageOf({
        remove: { columns: ['owner'] },
        add: {
          columns: [{ id: 'office', after: 'owner' }],
          labels: { columns: { office: 'Office' } },
        },
      }),
    ).toMatch(/^extendCollection: .*owner/)
  })
})

describe('extendCollection: throws on keys it does not know', () => {
  test.each([
    ['column', { change: { columns: { title: { nope: 1 } } } }],
    ['filter', { change: { filters: { status: { nope: 1 } } } }],
    ['action', { change: { actions: { open: { nope: 1 } } } }],
  ] as const)('on an unknown key in a %s patch', (_name, extension) => {
    expect(messageOf(extension)).toMatch(/^extendCollection: .*nope/)
  })

  test('on an unknown member of the extension', () => {
    expect(messageOf({ nope: {} } as unknown as Extension)).toMatch(
      /^extendCollection: .*nope/,
    )
  })

  test('on an unknown member of change', () => {
    expect(messageOf({ change: { nope: {} } })).toMatch(
      /^extendCollection: .*nope/,
    )
  })

  test('on an unknown member of change.labels', () => {
    expect(messageOf({ change: { labels: { nope: {} } } })).toMatch(
      /^extendCollection: .*nope/,
    )
  })

  test('on a grouping label for an id that is not a grouping', () => {
    expect(
      messageOf({ change: { labels: { groupings: { nope: 'x' } } } }),
    ).toMatch(/^extendCollection: .*nope/)
  })

  test('on an any-value label for an id that is not a filter', () => {
    expect(
      messageOf({ change: { labels: { anyValue: { nope: 'x' } } } }),
    ).toMatch(/^extendCollection: .*nope/)
  })

  test('on an option label for an option a literal list does not offer', () => {
    expect(
      messageOf({ change: { labels: { options: { status: { nope: 'x' } } } } }),
    ).toMatch(/^extendCollection: .*nope/)
  })

  test('not on option labels of a filter whose options come from a catalog or another member', () => {
    expect(() =>
      extend(base, {
        change: {
          labels: {
            options: { label: { anything: 'x' }, kind: { anything: 'y' } },
          },
        },
      }),
    ).not.toThrow()
  })

  test('on a text key that neither the pattern nor the base definition knows', () => {
    expect(messageOf({ change: { texts: { nope: 'x' } } })).toMatch(
      /^extendCollection: .*nope/,
    )
  })

  test('on a nested text key that neither the pattern nor the base definition knows', () => {
    expect(
      messageOf({ change: { texts: { savedViews: { nope: 'x' } } } }),
    ).toMatch(/^extendCollection: .*nope/)
  })

  test('on a default filter that is not a filter id', () => {
    expect(
      messageOf({ change: { defaults: { filters: { nope: 'x' } } } }),
    ).toMatch(/^extendCollection: .*nope/)
  })

  test('with an Error, not another kind of value', () => {
    expect(() => extend(base, { change: { nope: {} } })).toThrow(Error)
  })
})
