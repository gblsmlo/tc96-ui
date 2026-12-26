import { describe, expect, test } from 'bun:test'

import type { CollectionDefinition, CollectionType } from '../types/definition'
import type { CollectionStateOf } from '../types/state'
import { resolveCollectionSelectionActions } from './selection-actions'

interface Request {
  readonly id: string
  readonly title: string
  readonly read: boolean
  readonly locked?: boolean
}

const definition = {
  key: 'requests',
  record: {
    type: {} as CollectionType<Request>,
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  columns: [{ id: 'title' }],
  selection: true,
  actions: {
    open: { on: 'row' },
    archive: { on: 'selection', icon: 'archive', tone: 'destructive' },
    markRead: { on: ['row', 'selection'], when: { read: false } },
    merge: { on: 'selection', max: 2 },
    reassign: { on: 'selection', choices: 'people' },
    label: { on: 'selection', choices: ['x', 'y'] },
    unlock: { on: 'selection', when: { locked: true } },
  },
  labels: {
    columns: { title: 'Title' },
    actions: {
      open: 'Open',
      archive: 'Archive',
      markRead: 'Mark as read',
      merge: 'Merge',
      reassign: 'Reassign',
      label: 'Label',
      unlock: 'Unlock',
    },
  },
} as const satisfies CollectionDefinition

type State = CollectionStateOf<typeof definition>

const baseState: State = {
  layout: 'datatable',
  view: null,
  savedViewId: null,
  sort: null,
  filters: {},
  groupBy: null,
  collapsedGroupIds: [],
  visibleColumns: ['title'],
  selectedIds: [],
  page: 1,
  pageSize: null,
  density: 'medium',
  expandedIds: [],
  showSubRecords: true,
}

const records: Request[] = [
  { id: 'r1', title: 'One', read: false },
  { id: 'r2', title: 'Two', read: false },
  { id: 'r3', title: 'Three', read: true },
  { id: 'r4', title: 'Four', read: false, locked: true },
  { id: 'r5', title: 'Five', read: false, locked: false },
]

const catalogs = {
  people: [
    { id: 'ana', label: 'Ana Souza' },
    { id: 'bia', label: 'Bia Lima' },
  ],
}

function resolve(selectedIds: readonly string[], recordList = records) {
  return resolveCollectionSelectionActions(
    definition,
    { ...baseState, selectedIds },
    recordList,
    catalogs,
  )
}

function actionOf(selectedIds: readonly string[], id: string) {
  const action = resolve(selectedIds).find((entry) => entry.id === id)
  if (!action) throw new Error(`action ${id} is not offered`)
  return action
}

describe('resolveCollectionSelectionActions: which actions are offered', () => {
  test('offers the actions that work on a selection, in declaration order', () => {
    expect(resolve(['r1']).map((action) => action.id)).toEqual([
      'archive',
      'markRead',
      'merge',
      'reassign',
      'label',
      'unlock',
    ])
  })

  test('does not offer an action that works on a row only', () => {
    expect(resolve(['r1']).some((action) => action.id === 'open')).toBe(false)
  })

  test('labels each action with the action label and carries its icon', () => {
    expect(actionOf(['r1'], 'markRead').label).toBe('Mark as read')
    expect(actionOf(['r1'], 'archive').icon).toBe('archive')
    expect(actionOf(['r1'], 'merge').icon).toBeUndefined()
  })

  test('carries the tone of an action and none for the others', () => {
    expect(actionOf(['r1'], 'archive').tone).toBe('destructive')
    expect(actionOf(['r1'], 'markRead').tone).toBeUndefined()
  })

  test('marks no action as added when the definition was not extended', () => {
    expect(resolve(['r1']).every((action) => action.added === false)).toBe(true)
  })

  test('marks an action the extension added', () => {
    const extended = Object.assign({}, definition, {
      __added: { actions: ['archive'], columns: [] },
    })
    const actions = resolveCollectionSelectionActions(
      extended,
      { ...baseState, selectedIds: ['r1'] },
      records,
      catalogs,
    )
    expect(actions.find((a) => a.id === 'archive')?.added).toBe(true)
    expect(actions.find((a) => a.id === 'merge')?.added).toBe(false)
  })
})

describe('resolveCollectionSelectionActions: the ids an action runs on', () => {
  test('runs on every selected id when no condition applies', () => {
    const action = actionOf(['r1', 'r3'], 'archive')
    expect(action.ids).toEqual(['r1', 'r3'])
    expect(action.disabled).toBe(false)
  })

  test('runs only on the selected records that pass the condition', () => {
    const action = actionOf(['r1', 'r3', 'r2'], 'markRead')
    expect(action.ids).toEqual(['r1', 'r2'])
    expect(action.disabled).toBe(false)
  })

  test('leaves out a selected id whose record is not in the records', () => {
    const action = actionOf(['r1', 'gone'], 'archive')
    expect(action.ids).toEqual(['r1'])
  })

  test('treats an absent field as passing the condition', () => {
    const action = actionOf(['r1', 'r4'], 'unlock')
    expect(action.ids).toEqual(['r1', 'r4'])
  })

  test('refuses a record whose boolean field is the opposite of the condition', () => {
    const action = actionOf(['r4', 'r5'], 'unlock')
    expect(action.ids).toEqual(['r4'])
  })
})

describe('resolveCollectionSelectionActions: disabled', () => {
  test('is disabled when nothing is selected', () => {
    const actions = resolve([])
    expect(actions.every((action) => action.disabled)).toBe(true)
  })

  test('is disabled when no selected record passes the condition', () => {
    const action = actionOf(['r3'], 'markRead')
    expect(action.ids).toEqual([])
    expect(action.disabled).toBe(true)
  })

  test('is disabled when only ids without a record are selected', () => {
    const action = actionOf(['gone'], 'archive')
    expect(action.disabled).toBe(true)
  })

  test('is enabled at the maximum and disabled above it', () => {
    expect(actionOf(['r1', 'r2'], 'merge').disabled).toBe(false)
    expect(actionOf(['r1', 'r2', 'r3'], 'merge').disabled).toBe(true)
  })

  test('counts the selected records that are on screen against the maximum, even when some are not eligible', () => {
    expect(actionOf(['r1', 'r2', 'r3'], 'merge').disabled).toBe(true)
    expect(actionOf(['r1', 'r3'], 'markRead').disabled).toBe(false)
  })

  test('does not count a selected id that is not in the records against the maximum', () => {
    const action = actionOf(['r1', 'r2', 'gone'], 'merge')
    expect(action.disabled).toBe(false)
    expect(action.ids).toEqual(['r1', 'r2'])
  })

  test('still disables above the maximum when the extra id has a record', () => {
    expect(actionOf(['r1', 'r2', 'gone', 'r5'], 'merge').disabled).toBe(true)
  })

  test('is disabled when the only eligible id is not in the records', () => {
    const action = actionOf(['gone', 'r3'], 'markRead')
    expect(action.ids).toEqual([])
    expect(action.disabled).toBe(true)
  })

  test('ignores selected ids when the records list is empty', () => {
    const action = resolveCollectionSelectionActions(
      definition,
      { ...baseState, selectedIds: ['r1', 'r2'] },
      [],
      catalogs,
    ).find((entry) => entry.id === 'archive')
    expect(action?.ids).toEqual([])
    expect(action?.disabled).toBe(true)
  })

  test('has no limit when the action sets no maximum', () => {
    const everyone = ['r1', 'r2', 'r3', 'r4', 'r5']
    expect(actionOf(everyone, 'archive').disabled).toBe(false)
  })

  test('does not disable an action because another one is disabled', () => {
    const all = resolve(['r1', 'r2', 'r3'])
    expect(all.find((a) => a.id === 'merge')?.disabled).toBe(true)
    expect(all.find((a) => a.id === 'archive')?.disabled).toBe(false)
  })
})

describe('resolveCollectionSelectionActions: choices', () => {
  test('has no choices when the action offers none', () => {
    expect(actionOf(['r1'], 'archive').choices).toBeNull()
  })

  test('lists the catalog options, labelled, as the choices', () => {
    expect(actionOf(['r1'], 'reassign').choices).toEqual([
      { id: 'ana', label: 'Ana Souza' },
      { id: 'bia', label: 'Bia Lima' },
    ])
  })

  test('lists a literal choice list with the ids as labels', () => {
    expect(actionOf(['r1'], 'label').choices).toEqual([
      { id: 'x', label: 'x' },
      { id: 'y', label: 'y' },
    ])
  })
})

describe('resolveCollectionSelectionActions: purity', () => {
  test('does not write to the state or the records', () => {
    const frozenRecords = Object.freeze(records.map((r) => Object.freeze(r)))
    const frozenState = Object.freeze({
      ...baseState,
      selectedIds: Object.freeze(['r1', 'r2']),
    })
    expect(() =>
      resolveCollectionSelectionActions(
        definition,
        frozenState,
        frozenRecords,
        catalogs,
      ),
    ).not.toThrow()
  })
})

describe('resolveCollectionSelectionActions: disabled with a reason', () => {
  test('disables the action the caller blocks and keeps its reason', () => {
    const seen: string[][] = []
    const offered = resolveCollectionSelectionActions(
      definition,
      { ...baseState, selectedIds: ['r1', 'r2'] },
      records,
      catalogs,
      (id, rows) => {
        if (id !== 'archive') return undefined
        seen.push(rows.map((row) => String(row.id)))
        return { disabled: true, reason: 'No permission' }
      },
    )
    const archive = offered.find((action) => action.id === 'archive')
    expect(archive?.disabled).toBe(true)
    expect(archive?.disabledReason).toBe('No permission')
    expect(seen).toEqual([['r1', 'r2']])
    expect(offered.find((action) => action.id === 'markRead')?.disabled).toBe(
      false,
    )
    expect(offered.map((action) => action.id)).toContain('archive')
  })
})

describe('resolveCollectionSelectionActions: an action that undoes another', () => {
  const toggled = {
    ...definition,
    actions: {
      markRead: { on: 'selection', when: { read: false } },
      markUnread: {
        on: 'selection',
        toggleOf: 'markRead',
        when: { read: true },
      },
    },
    labels: {
      columns: { title: 'Title' },
      actions: { markRead: 'Mark as read', markUnread: 'Mark as unread' },
    },
  } as const satisfies CollectionDefinition

  const offered = (...selectedIds: string[]) =>
    resolveCollectionSelectionActions(
      toggled,
      { ...baseState, selectedIds },
      records,
    ).map(({ disabled, id, ids }) => ({ disabled, id, ids }))

  test('offers the action the selected records still need', () => {
    expect(offered('r1')).toEqual([
      { disabled: false, id: 'markRead', ids: ['r1'] },
    ])
  })

  test('offers the one that undoes it when every selected record has it', () => {
    expect(offered('r3')).toEqual([
      { disabled: false, id: 'markUnread', ids: ['r3'] },
    ])
  })

  test('offers the first one for a mixed selection, only on the records that need it', () => {
    expect(offered('r1', 'r3')).toEqual([
      { disabled: false, id: 'markRead', ids: ['r1'] },
    ])
  })

  test('keeps the first one, disabled, when neither runs', () => {
    expect(offered()).toEqual([{ disabled: true, id: 'markRead', ids: [] }])
  })

  test('leaves the action on its own when the other is not on the bar', () => {
    const { markUnread } = toggled.actions
    const alone = resolveCollectionSelectionActions(
      { ...toggled, actions: { markUnread } } as CollectionDefinition,
      { ...baseState, selectedIds: ['r1'] } as never,
      records as never,
    )
    expect(alone.map(({ id }) => id)).toEqual(['markUnread'])
  })
})
