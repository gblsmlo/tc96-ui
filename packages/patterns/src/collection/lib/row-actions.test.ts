import { describe, expect, test } from 'bun:test'

import type { CollectionDefinition, CollectionType } from '../types/definition'
import {
  collectionHasRowActions,
  resolveCollectionRowActions,
} from './row-actions'

interface File {
  readonly id: string
  readonly name: string
  readonly pinned: boolean
  readonly canDelete?: boolean
}

const definition = {
  key: 'files',
  record: { type: {} as CollectionType<File>, key: 'id', label: 'name' },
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
} as const satisfies CollectionDefinition

const ids = (record: File) =>
  resolveCollectionRowActions(definition, record).map((action) => action.id)

describe('resolveCollectionRowActions', () => {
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
    const offered = resolveCollectionRowActions(definition, {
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
    const tones = resolveCollectionRowActions(definition, {
      id: 'f1',
      name: 'One',
      pinned: false,
    }).map((action) => action.tone)
    expect(tones).toEqual([undefined, undefined, undefined, 'destructive'])
  })

  test('carries the label, the icon key and whether the extension added it', () => {
    const [open] = resolveCollectionRowActions(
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

describe('collectionHasRowActions', () => {
  test('is true when an action is offered on the row, with choices or not', () => {
    expect(collectionHasRowActions(definition)).toBe(true)
    expect(
      collectionHasRowActions({
        ...definition,
        actions: {
          archive: { on: 'selection' },
          move: { on: 'row', choices: ['inbox'] },
        },
      }),
    ).toBe(true)
    expect(
      collectionHasRowActions({
        ...definition,
        actions: { archive: { on: 'selection' } },
      }),
    ).toBe(false)
  })
})

describe('resolveCollectionRowActions: disabled with a reason', () => {
  const record = { id: 'f1', name: 'One', pinned: false } satisfies File

  test('keeps a blocked action in the menu with its reason', () => {
    const offered = resolveCollectionRowActions(
      definition,
      record,
      undefined,
      (id) =>
        id === 'open' ? { disabled: true, reason: 'No permission' } : undefined,
    )
    expect(offered.find((action) => action.id === 'open')).toMatchObject({
      disabled: true,
      disabledReason: 'No permission',
    })
    expect(offered.map((action) => action.id)).toEqual([
      'open',
      'pin',
      'move',
      'delete',
    ])
    expect(
      offered.find((action) => action.id === 'pin')?.disabled,
    ).toBeUndefined()
  })

  test('disables without a reason', () => {
    const [first] = resolveCollectionRowActions(
      definition,
      record,
      undefined,
      () => ({ disabled: true }),
    )
    expect(first?.disabled).toBe(true)
    expect(first).not.toHaveProperty('disabledReason')
  })
})
