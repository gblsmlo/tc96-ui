import { describe, expect, test } from 'bun:test'

import type {
  CollectionViewInput,
  CollectionViewType,
} from '../types/definition'
import { resolveCollectionViewColumns } from './resolve-collection-view-columns'

interface Request {
  readonly id: string
  readonly title: string
}

const definition = {
  key: 'requests',
  record: {
    type: {} as CollectionViewType<Request>,
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  columns: [
    { id: 'title', size: 320, grow: true, loading: 'title' },
    { id: 'status', loading: 'badge', icon: 'status' },
    { id: 'amount', align: 'end', hideable: true, loading: 'text' },
    { id: 'actions', headerHidden: true, loading: 'control' },
    { id: 'owner' },
  ],
  labels: {
    columns: {
      title: 'Title',
      status: 'Status',
      amount: 'Amount',
      actions: 'Row actions',
      owner: 'Owner',
    },
  },
} as const satisfies CollectionViewInput

function columnOf(id: string) {
  const column = resolveCollectionViewColumns(definition).find(
    (entry) => entry.id === id,
  )
  if (!column) throw new Error(`no description for ${id}`)
  return column
}

describe('resolveCollectionViewColumns', () => {
  test('describes one column per declared column, in the declared order', () => {
    expect(resolveCollectionViewColumns(definition).map((c) => c.id)).toEqual([
      'title',
      'status',
      'amount',
      'actions',
      'owner',
    ])
  })

  test('takes the header text from the column labels', () => {
    expect(columnOf('title').label).toBe('Title')
    expect(columnOf('actions').label).toBe('Row actions')
  })

  test('carries the width, the growth and the alignment the column declares', () => {
    expect(columnOf('title').size).toBe(320)
    expect(columnOf('title').grow).toBe(true)
    expect(columnOf('amount').align).toBe('end')
  })

  test('leaves the width and the alignment open when the column declares none', () => {
    expect(columnOf('owner').size).toBeUndefined()
    expect(columnOf('owner').align).toBeUndefined()
  })

  test('does not grow, hide its header or offer hiding unless the column asks', () => {
    const plain = columnOf('owner')
    expect(plain.grow).toBe(false)
    expect(plain.headerHidden).toBe(false)
    expect(plain.hideable).toBe(false)
  })

  test('marks a hideable column and a column with a hidden header', () => {
    expect(columnOf('amount').hideable).toBe(true)
    expect(columnOf('actions').headerHidden).toBe(true)
  })

  test('shows the skeleton the column declares while loading', () => {
    expect(columnOf('title').skeleton).toBe('title')
    expect(columnOf('status').skeleton).toBe('badge')
    expect(columnOf('amount').skeleton).toBe('text')
    expect(columnOf('actions').skeleton).toBe('control')
  })

  test('carries the icon key of the column', () => {
    expect(columnOf('status').icon).toBe('status')
    expect(columnOf('owner').icon).toBeUndefined()
  })

  test('does not write to the definition', () => {
    const before = JSON.stringify(definition.columns)
    resolveCollectionViewColumns(definition)
    expect(JSON.stringify(definition.columns)).toBe(before)
  })
})
