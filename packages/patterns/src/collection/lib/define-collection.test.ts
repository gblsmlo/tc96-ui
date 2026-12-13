import { describe, expect, test } from 'bun:test'

import type { CollectionDefinition, CollectionType } from '../types/definition'
import { defineCollection } from './define-collection'

interface Request {
  readonly id: string
  readonly title: string
}

const define = defineCollection as unknown as (
  definition: CollectionDefinition,
) => CollectionDefinition

const valid = {
  key: 'requests',
  record: {
    type: {} as CollectionType<Request>,
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  columns: [{ id: 'title' }, { id: 'status' }],
  sorts: ['newest', 'oldest'],
  views: { items: ['mine', 'team'] },
  actions: {
    open: { on: ['row', 'selection'], max: 1 },
    remove: { on: 'selection' },
  },
  selection: true,
  labels: {
    columns: { title: 'Title', status: 'Status' },
    sorts: { newest: 'Newest', oldest: 'Oldest' },
    views: { mine: 'Mine', team: 'Team' },
    actions: { open: 'Open', remove: 'Remove' },
  },
} as const satisfies CollectionDefinition

function messageOf(definition: CollectionDefinition): string {
  try {
    define(definition)
  } catch (error) {
    return error instanceof Error ? error.message : String(error)
  }
  return ''
}

describe('defineCollection: a valid definition', () => {
  test('returns the very object it received', () => {
    expect(define(valid)).toBe(valid)
  })

  test('accepts a column that sorts by a declared sort', () => {
    const sorted: CollectionDefinition = {
      ...valid,
      columns: [{ id: 'title', sort: 'newest' }, { id: 'status' }],
    }
    expect(define(sorted)).toBe(sorted)
  })

  test('accepts a column named select when the table has no selection', () => {
    const noSelection: CollectionDefinition = {
      ...valid,
      selection: false,
      columns: [{ id: 'select' }, { id: 'title' }],
      labels: {
        ...valid.labels,
        columns: { select: 'Select', title: 'Title' },
      },
    }
    expect(define(noSelection)).toBe(noSelection)
  })

  test('accepts a column named actions when no action is drawn on the row', () => {
    const selectionOnly: CollectionDefinition = {
      ...valid,
      actions: { remove: { on: 'selection' } },
      columns: [{ id: 'actions' }, { id: 'title' }],
      labels: {
        ...valid.labels,
        actions: { remove: 'Remove' },
        columns: { actions: 'Actions', title: 'Title' },
      },
    }
    expect(define(selectionOnly)).toBe(selectionOnly)
  })

  test('accepts a max on an action that runs on the selection', () => {
    const limited: CollectionDefinition = {
      ...valid,
      actions: {
        open: { on: 'selection', max: 3 },
        merge: { on: ['row', 'selection'], max: 1 },
      },
    }
    expect(define(limited)).toBe(limited)
  })

  test('accepts reorder on a definition drawn on the datatable', () => {
    const reordered: CollectionDefinition = { ...valid, reorder: true }
    expect(define(reordered)).toBe(reordered)
  })

  test('accepts a column named drag when the definition does not reorder', () => {
    const named: CollectionDefinition = {
      ...valid,
      columns: [{ id: 'drag' }, { id: 'title' }],
      labels: { ...valid.labels, columns: { drag: 'Drag', title: 'Title' } },
    }
    expect(define(named)).toBe(named)
  })

  test('accepts sub-records on a definition drawn on a table', () => {
    const tree: CollectionDefinition = {
      ...valid,
      record: { ...valid.record, subRecords: { field: 'children' } },
      layouts: { datagrid: true },
    }
    expect(define(tree)).toBe(tree)
  })

  test('accepts page sizes on a paginated definition, with a default among them', () => {
    const paged: CollectionDefinition = {
      ...valid,
      pagination: true,
      pageSizes: [10, 20, 50],
      defaults: { pageSize: 20 },
    }
    expect(define(paged)).toBe(paged)
  })

  test('accepts a definition with only one layout and no optional member', () => {
    const minimal = {
      key: 'minimal',
      record: valid.record,
      layouts: { list: true },
      columns: [{ id: 'title' }],
      labels: { columns: { title: 'Title' } },
    } satisfies CollectionDefinition
    expect(define(minimal)).toBe(minimal)
  })
})

describe('defineCollection: throws', () => {
  test('on duplicate column ids', () => {
    const message = messageOf({
      ...valid,
      columns: [{ id: 'title' }, { id: 'status' }, { id: 'title' }],
    })
    expect(message).toMatch(/^defineCollection: .*columns.*title/i)
  })

  test('on a column named select when the table has a selection', () => {
    const message = messageOf({
      ...valid,
      selection: true,
      columns: [{ id: 'select' }, { id: 'title' }],
      labels: {
        ...valid.labels,
        columns: { select: 'Select', title: 'Title' },
      },
    })
    expect(message).toMatch(/^defineCollection: .*select/i)
  })

  test('on a column named actions when an action is drawn on the row', () => {
    const message = messageOf({
      ...valid,
      columns: [{ id: 'actions' }, { id: 'title' }],
      labels: {
        ...valid.labels,
        columns: { actions: 'Actions', title: 'Title' },
      },
    })
    expect(message).toMatch(/^defineCollection: columns: .*"actions"/)
  })

  test('on duplicate sort ids', () => {
    const message = messageOf({
      ...valid,
      sorts: ['newest', 'oldest', 'newest'],
    })
    expect(message).toMatch(/^defineCollection: .*sorts.*newest/i)
  })

  test('on duplicate view ids', () => {
    const message = messageOf({
      ...valid,
      views: { items: ['mine', 'team', 'mine'] },
    })
    expect(message).toMatch(/^defineCollection: .*views.*mine/i)
  })

  test('on a max for an action that only runs on a row', () => {
    const message = messageOf({
      ...valid,
      actions: { open: { on: ['row'], max: 2 } },
      labels: { ...valid.labels, actions: { open: 'Open' } },
    })
    expect(message).toMatch(/^defineCollection: .*open.*max/i)
  })

  test.each([0, -1, 1.5, Number.NaN])(
    'on a max of %p, which is not a positive integer',
    (max) => {
      const message = messageOf({
        ...valid,
        actions: { open: { on: 'selection', max } },
        labels: { ...valid.labels, actions: { open: 'Open' } },
      })
      expect(message).toMatch(/^defineCollection: .*open.*max/i)
    },
  )

  test('on a column sort that is not a declared sort', () => {
    const message = messageOf({
      ...valid,
      columns: [{ id: 'title', sort: 'title' }, { id: 'status' }],
    })
    expect(message).toMatch(/^defineCollection: columns\.title\.sort/)
  })

  test('on a column that sorts with a hidden header', () => {
    const message = messageOf({
      ...valid,
      columns: [
        { id: 'title', sort: 'newest', headerHidden: true },
        { id: 'status' },
      ],
    })
    expect(message).toMatch(
      /^defineCollection: columns\.title\.sort: a column with a hidden header cannot sort/,
    )
  })

  test('on a column named drag when the definition reorders', () => {
    const message = messageOf({
      ...valid,
      reorder: true,
      columns: [{ id: 'drag' }, { id: 'title' }],
      labels: { ...valid.labels, columns: { drag: 'Drag', title: 'Title' } },
    })
    expect(message).toMatch(/^defineCollection: columns: .*"drag"/)
  })

  test('on reorder without the datatable layout', () => {
    const message = messageOf({
      ...valid,
      reorder: true,
      layouts: { list: true },
    })
    expect(message).toMatch(
      /^defineCollection: reorder: reorder needs the datatable layout/,
    )
  })

  test('on reorder with the datagrid layout', () => {
    const message = messageOf({
      ...valid,
      reorder: true,
      layouts: { datagrid: true, datatable: true },
    })
    expect(message).toMatch(
      /^defineCollection: reorder: .*remove the datagrid layout/,
    )
  })

  test('on sub-records without a layout that draws them', () => {
    const message = messageOf({
      ...valid,
      record: { ...valid.record, subRecords: { field: 'children' } },
      layouts: { gallery: true },
    })
    expect(message).toMatch(
      /^defineCollection: record\.subRecords: sub-records need the datatable, datagrid, list or kanban layout/,
    )
  })

  test('on a sub-record create field that is not a column', () => {
    const message = messageOf({
      ...valid,
      record: {
        ...valid.record,
        subRecords: {
          field: 'children',
          create: { fields: [{ id: 'owner' }] },
        },
      },
    })
    expect(message).toMatch(
      /^defineCollection: record\.subRecords\.create\.fields: "owner" is not a column id/,
    )
  })

  test('on reorder with sub-records', () => {
    const message = messageOf({
      ...valid,
      record: { ...valid.record, subRecords: { field: 'children' } },
      reorder: true,
    })
    expect(message).toMatch(
      /^defineCollection: reorder: reorder cannot combine with sub-records/,
    )
  })

  test('on page sizes without pagination', () => {
    expect(messageOf({ ...valid, pageSizes: [10, 20] })).toMatch(
      /^defineCollection: pageSizes: page sizes need pagination/,
    )
  })

  test('on an empty list of page sizes', () => {
    expect(messageOf({ ...valid, pagination: true, pageSizes: [] })).toMatch(
      /^defineCollection: pageSizes: at least one page size is required/,
    )
  })

  test.each([0, -10, 2.5])('on page size %d', (size) => {
    expect(
      messageOf({ ...valid, pagination: true, pageSizes: [10, size] }),
    ).toMatch(/^defineCollection: pageSizes: .* is not a positive integer/)
  })

  test('on a duplicate page size', () => {
    expect(
      messageOf({ ...valid, pagination: true, pageSizes: [10, 20, 10] }),
    ).toMatch(/^defineCollection: pageSizes: duplicate page size 10/)
  })

  test('on a default page size the definition does not offer', () => {
    expect(
      messageOf({
        ...valid,
        pagination: true,
        pageSizes: [10, 20],
        defaults: { pageSize: 30 },
      }),
    ).toMatch(
      /^defineCollection: defaults\.pageSize: 30 is not one of the page sizes/,
    )
    expect(messageOf({ ...valid, defaults: { pageSize: 30 } })).toMatch(
      /^defineCollection: defaults\.pageSize: 30 is not one of the page sizes/,
    )
  })

  test('on a definition with no layout', () => {
    const message = messageOf({ ...valid, layouts: {} })
    expect(message).toMatch(/^defineCollection: .*layout/i)
  })

  test('with an Error, not another kind of value', () => {
    expect(() => define({ ...valid, layouts: {} })).toThrow(Error)
  })
})

describe('defineCollection: layouts.list.fields', () => {
  test('accepts fields that name columns', () => {
    const listed: CollectionDefinition = {
      ...valid,
      layouts: { list: { fields: [{ id: 'status', width: 'w-28' }] } },
    }
    expect(define(listed)).toBe(listed)
  })

  test('fails on an id that is not a column', () => {
    expect(
      messageOf({
        ...valid,
        layouts: { list: { fields: [{ id: 'due' }] } },
      }),
    ).toBe('defineCollection: layouts.list.fields: "due" is not a column id')
  })

  test('fails on a repeated id', () => {
    expect(
      messageOf({
        ...valid,
        layouts: { list: { fields: [{ id: 'status' }, { id: 'status' }] } },
      }),
    ).toBe('defineCollection: layouts.list.fields: duplicate id "status"')
  })
})

describe('defineCollection: layouts.kanban.fields', () => {
  const kanban = {
    ...valid,
    groupings: { status: { field: 'status', options: ['open'] } },
  }

  test('accepts fields that name columns', () => {
    const board: CollectionDefinition = {
      ...kanban,
      layouts: {
        kanban: {
          groupBy: 'status',
          fields: [{ id: 'status', interactive: true }],
        },
      },
    }
    expect(define(board)).toBe(board)
  })

  test('fails on an id that is not a column', () => {
    expect(
      messageOf({
        ...kanban,
        layouts: { kanban: { groupBy: 'status', fields: [{ id: 'due' }] } },
      }),
    ).toBe('defineCollection: layouts.kanban.fields: "due" is not a column id')
  })

  test('fails on a repeated id', () => {
    expect(
      messageOf({
        ...kanban,
        layouts: {
          kanban: {
            groupBy: 'status',
            fields: [{ id: 'status' }, { id: 'status' }],
          },
        },
      }),
    ).toBe('defineCollection: layouts.kanban.fields: duplicate id "status"')
  })
})
