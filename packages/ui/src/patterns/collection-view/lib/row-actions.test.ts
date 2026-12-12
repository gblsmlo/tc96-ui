import { describe, expect, test } from 'bun:test'

import type {
  CollectionViewInput,
  CollectionViewType,
} from '../types/definition'
import {
  collectionViewHasRowActions,
  resolveCollectionViewRowActions,
} from './row-actions'

interface File {
  readonly id: string
  readonly name: string
  readonly pinned: boolean
  readonly canDelete?: boolean
}

const definition = {
  key: 'files',
  record: { type: {} as CollectionViewType<File>, key: 'id', label: 'name' },
  layouts: { datatable: true },
  columns: [{ id: 'name' }],
  actions: {
    open: { on: 'row', icon: 'open' },
    pin: { on: ['row', 'selection'], when: { pinned: false } },
    unpin: { on: 'row', when: { pinned: true } },
    archive: { on: 'selection' },
    move: { on: 'row', choices: ['inbox', 'trash'] },
    delete: {
      on: ['row', 'selection'],
      tone: 'destructive',
      when: { canDelete: true },
    },
  },
  labels: {
    columns: { name: 'Name' },
    actions: {
      open: 'Open',
      pin: 'Pin',
      unpin: 'Unpin',
      archive: 'Archive',
      move: 'Move',
      delete: 'Delete',
    },
  },
} as const satisfies CollectionViewInput

const ids = (record: File) =>
  resolveCollectionViewRowActions(definition, record).map((action) => action.id)

describe('resolveCollectionViewRowActions', () => {
  test('offers the row actions a record passes, in definition order', () => {
    expect(ids({ id: 'f1', name: 'One', pinned: false })).toEqual([
      'open',
      'pin',
      'move',
      'delete',
    ])
    expect(ids({ id: 'f2', name: 'Two', pinned: true })).toEqual([
      'open',
      'unpin',
      'move',
      'delete',
    ])
  })

  test('leaves out an action whose when the record fails', () => {
    expect(
      ids({ id: 'f3', name: 'Three', pinned: true, canDelete: false }),
    ).toEqual(['open', 'unpin', 'move'])
  })

  test('never offers a selection-only action', () => {
    expect(ids({ id: 'f1', name: 'One', pinned: false })).not.toContain(
      'archive',
    )
  })

  test('carries the choices of an action, labeled, and none for the others', () => {
    const offered = resolveCollectionViewRowActions(definition, {
      id: 'f1',
      name: 'One',
      pinned: false,
    })
    expect(offered.find((action) => action.id === 'move')?.choices).toEqual([
      { id: 'inbox', label: 'inbox' },
      { id: 'trash', label: 'trash' },
    ])
    expect(offered.find((action) => action.id === 'open')?.choices).toBeNull()
  })

  test('carries the tone of an action and none for the others', () => {
    const tones = resolveCollectionViewRowActions(definition, {
      id: 'f1',
      name: 'One',
      pinned: false,
    }).map((action) => action.tone)
    expect(tones).toEqual([undefined, undefined, undefined, 'destructive'])
  })

  test('carries the label, the icon key and whether the extension added it', () => {
    const [open] = resolveCollectionViewRowActions(
      { ...definition, __added: { actions: ['open'], columns: [] } },
      { id: 'f1', name: 'One', pinned: false },
    )
    expect(open).toEqual({
      id: 'open',
      label: 'Open',
      icon: 'open',
      tone: undefined,
      added: true,
      choices: null,
    })
  })
})

describe('collectionViewHasRowActions', () => {
  test('is true when an action is offered on the row, with choices or not', () => {
    expect(collectionViewHasRowActions(definition)).toBe(true)
    expect(
      collectionViewHasRowActions({
        ...definition,
        actions: {
          archive: { on: 'selection' },
          move: { on: 'row', choices: ['inbox'] },
        },
      }),
    ).toBe(true)
    expect(
      collectionViewHasRowActions({
        ...definition,
        actions: { archive: { on: 'selection' } },
      }),
    ).toBe(false)
  })
})
