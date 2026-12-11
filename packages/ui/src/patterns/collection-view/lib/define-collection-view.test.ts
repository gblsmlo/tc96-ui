import { describe, expect, test } from 'bun:test'

import type {
  CollectionViewInput,
  CollectionViewType,
} from '../types/definition'
import { defineCollectionView } from './define-collection-view'

interface Request {
  readonly id: string
  readonly title: string
}

const define = defineCollectionView as unknown as (
  definition: CollectionViewInput,
) => CollectionViewInput

const valid = {
  key: 'requests',
  record: {
    type: {} as CollectionViewType<Request>,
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
} as const satisfies CollectionViewInput

function messageOf(definition: CollectionViewInput): string {
  try {
    define(definition)
  } catch (error) {
    return error instanceof Error ? error.message : String(error)
  }
  return ''
}

describe('defineCollectionView: a valid definition', () => {
  test('returns the very object it received', () => {
    expect(define(valid)).toBe(valid)
  })

  test('accepts a column that sorts by a declared sort', () => {
    const sorted: CollectionViewInput = {
      ...valid,
      columns: [{ id: 'title', sort: 'newest' }, { id: 'status' }],
    }
    expect(define(sorted)).toBe(sorted)
  })

  test('accepts a column named select when the table has no selection', () => {
    const noSelection: CollectionViewInput = {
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
    const selectionOnly: CollectionViewInput = {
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
    const limited: CollectionViewInput = {
      ...valid,
      actions: {
        open: { on: 'selection', max: 3 },
        merge: { on: ['row', 'selection'], max: 1 },
      },
    }
    expect(define(limited)).toBe(limited)
  })

  test('accepts reorder on a definition drawn on the datatable', () => {
    const reordered: CollectionViewInput = { ...valid, reorder: true }
    expect(define(reordered)).toBe(reordered)
  })

  test('accepts a column named drag when the definition does not reorder', () => {
    const named: CollectionViewInput = {
      ...valid,
      columns: [{ id: 'drag' }, { id: 'title' }],
      labels: { ...valid.labels, columns: { drag: 'Drag', title: 'Title' } },
    }
    expect(define(named)).toBe(named)
  })

  test('accepts sub-records on a definition drawn on a table', () => {
    const tree: CollectionViewInput = {
      ...valid,
      record: { ...valid.record, subRecords: { field: 'children' } },
      layouts: { datagrid: true },
    }
    expect(define(tree)).toBe(tree)
  })

  test('accepts a definition with only one layout and no optional member', () => {
    const minimal = {
      key: 'minimal',
      record: valid.record,
      layouts: { list: true },
      columns: [{ id: 'title' }],
      labels: { columns: { title: 'Title' } },
    } satisfies CollectionViewInput
    expect(define(minimal)).toBe(minimal)
  })
})

describe('defineCollectionView: throws', () => {
  test('on duplicate column ids', () => {
    const message = messageOf({
      ...valid,
      columns: [{ id: 'title' }, { id: 'status' }, { id: 'title' }],
    })
    expect(message).toMatch(/^defineCollectionView: .*columns.*title/i)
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
    expect(message).toMatch(/^defineCollectionView: .*select/i)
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
    expect(message).toMatch(/^defineCollectionView: columns: .*"actions"/)
  })

  test('on duplicate sort ids', () => {
    const message = messageOf({
      ...valid,
      sorts: ['newest', 'oldest', 'newest'],
    })
    expect(message).toMatch(/^defineCollectionView: .*sorts.*newest/i)
  })

  test('on duplicate view ids', () => {
    const message = messageOf({
      ...valid,
      views: { items: ['mine', 'team', 'mine'] },
    })
    expect(message).toMatch(/^defineCollectionView: .*views.*mine/i)
  })

  test('on a max for an action that only runs on a row', () => {
    const message = messageOf({
      ...valid,
      actions: { open: { on: ['row'], max: 2 } },
      labels: { ...valid.labels, actions: { open: 'Open' } },
    })
    expect(message).toMatch(/^defineCollectionView: .*open.*max/i)
  })

  test.each([0, -1, 1.5, Number.NaN])(
    'on a max of %p, which is not a positive integer',
    (max) => {
      const message = messageOf({
        ...valid,
        actions: { open: { on: 'selection', max } },
        labels: { ...valid.labels, actions: { open: 'Open' } },
      })
      expect(message).toMatch(/^defineCollectionView: .*open.*max/i)
    },
  )

  test('on a column sort that is not a declared sort', () => {
    const message = messageOf({
      ...valid,
      columns: [{ id: 'title', sort: 'title' }, { id: 'status' }],
    })
    expect(message).toMatch(/^defineCollectionView: columns\.title\.sort/)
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
      /^defineCollectionView: columns\.title\.sort: a column with a hidden header cannot sort/,
    )
  })

  test('on a column named drag when the definition reorders', () => {
    const message = messageOf({
      ...valid,
      reorder: true,
      columns: [{ id: 'drag' }, { id: 'title' }],
      labels: { ...valid.labels, columns: { drag: 'Drag', title: 'Title' } },
    })
    expect(message).toMatch(/^defineCollectionView: columns: .*"drag"/)
  })

  test('on reorder without the datatable layout', () => {
    const message = messageOf({
      ...valid,
      reorder: true,
      layouts: { list: true },
    })
    expect(message).toMatch(
      /^defineCollectionView: reorder: reorder needs the datatable layout/,
    )
  })

  test('on reorder with the datagrid layout', () => {
    const message = messageOf({
      ...valid,
      reorder: true,
      layouts: { datagrid: true, datatable: true },
    })
    expect(message).toMatch(
      /^defineCollectionView: reorder: .*remove the datagrid layout/,
    )
  })

  test('on sub-records without a table layout', () => {
    const message = messageOf({
      ...valid,
      record: { ...valid.record, subRecords: { field: 'children' } },
      layouts: { list: true },
    })
    expect(message).toMatch(
      /^defineCollectionView: record\.subRecords: sub-records need the datatable or the datagrid layout/,
    )
  })

  test('on reorder with sub-records', () => {
    const message = messageOf({
      ...valid,
      record: { ...valid.record, subRecords: { field: 'children' } },
      reorder: true,
    })
    expect(message).toMatch(
      /^defineCollectionView: reorder: reorder cannot combine with sub-records/,
    )
  })

  test('on a definition with no layout', () => {
    const message = messageOf({ ...valid, layouts: {} })
    expect(message).toMatch(/^defineCollectionView: .*layout/i)
  })

  test('with an Error, not another kind of value', () => {
    expect(() => define({ ...valid, layouts: {} })).toThrow(Error)
  })
})
