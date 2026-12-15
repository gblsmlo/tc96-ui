import { describe, expect, test } from 'bun:test'

import type { CollectionType } from '../types/definition'
import type { CollectionCell } from '../types/parts'
import { defineCollection } from './define-collection'
import { defineCollectionParts } from './define-collection-parts'
import { extendCollection } from './extend-collection'

interface Request {
  readonly id: string
  readonly title: string
  readonly status: string
}

const base = defineCollection({
  key: 'requests',
  record: { type: {} as CollectionType<Request>, key: 'id', label: 'title' },
  layouts: { datatable: true, list: true },
  columns: [{ id: 'title' }, { id: 'status' }],
  actions: { open: { on: ['row'] }, share: { on: ['row'] } },
  labels: {
    actions: { open: 'Open', share: 'Share' },
    columns: { status: 'Status', title: 'Title' },
  },
} as const)

const Title: CollectionCell<typeof base> = ({ record }) => record.title
const Status: CollectionCell<typeof base> = ({ record }) => record.status
const ListRecord = () => null

const baseParts = defineCollectionParts(base, {
  cells: { status: Status, title: Title },
  records: { list: ListRecord },
})

const changed = extendCollection(base, {
  change: { labels: { columns: { status: 'State' } } },
  remove: { actions: ['share'] },
})

const added = extendCollection(changed, {
  add: { columns: [{ id: 'due' }], labels: { columns: { due: 'Due' } } },
})

describe('defineCollectionParts', () => {
  test('takes the parts of the definition an extension was built from', () => {
    const parts: object = defineCollectionParts(changed, baseParts)
    expect(parts).toBe(baseParts)
  })

  test('takes the parts of the base spread next to the cells of the added columns', () => {
    const Due: CollectionCell<typeof added> = () => null
    const parts = defineCollectionParts(added, {
      ...baseParts,
      cells: { ...baseParts.cells, due: Due },
    })
    expect(Object.keys(parts.cells)).toEqual(['status', 'title', 'due'])
  })

  test('takes the parts of the base when the extension removes the layouts they serve', () => {
    const tableOnly = extendCollection(base, { remove: { layouts: ['list'] } })
    const parts: object = defineCollectionParts(tableOnly, baseParts)
    expect(parts).toBe(baseParts)
  })

  test('still asks for a cell for every added column', () => {
    // @ts-expect-error: the base parts have no cell for the added column due
    const parts = defineCollectionParts(added, baseParts)
    expect(parts.cells).not.toHaveProperty('due')
  })
})
