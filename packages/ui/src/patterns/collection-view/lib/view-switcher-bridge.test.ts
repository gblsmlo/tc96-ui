import { describe, expect, test } from 'bun:test'

import type { ViewSwitcherActionName } from '../../collection-toolbar/view-switcher/lib/view-switcher-schema'
import type {
  CollectionViewInput,
  CollectionViewType,
} from '../types/definition'
import type { CollectionViewStateOf } from '../types/state'
import { initialCollectionViewState } from './initial-collection-view-state'
import { nextCollectionViewState } from './next-collection-view-state'
import {
  actionFromViewSwitcher,
  changeFromViewSwitcher,
  collectionViewSwitcherIds,
  collectionViewSwitcherValue,
} from './view-switcher-bridge'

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
  views: { all: true, items: ['mine', 'team'], saved: true },
  columns: [{ id: 'title' }],
  labels: {
    columns: { title: 'Title' },
    views: { all: 'All', mine: 'Mine', team: 'Team' },
  },
} as const satisfies CollectionViewInput

type State = CollectionViewStateOf<typeof definition>

const state: State = {
  layout: 'datatable',
  view: 'mine',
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

describe('collectionViewSwitcherIds', () => {
  test('names the all choice, the two groups and the saved prefix', () => {
    expect(collectionViewSwitcherIds.all).toBe('all')
    expect(collectionViewSwitcherIds.fixedGroup).toBe('views')
    expect(collectionViewSwitcherIds.savedGroup).toBe('saved')
    expect(collectionViewSwitcherIds.savedPrefix).toBe('saved:')
  })
})

describe('collectionViewSwitcherValue', () => {
  test('is the saved view, prefixed, when one is selected', () => {
    expect(collectionViewSwitcherValue({ ...state, savedViewId: 'abc' })).toBe(
      'saved:abc',
    )
  })

  test('puts the saved view before the fixed view', () => {
    expect(
      collectionViewSwitcherValue({ ...state, view: 'team', savedViewId: 'x' }),
    ).toBe('saved:x')
  })

  test('is the fixed view when no saved view is selected', () => {
    expect(collectionViewSwitcherValue({ ...state, view: 'team' })).toBe('team')
  })

  test('is all when neither a saved view nor a fixed view is selected', () => {
    expect(collectionViewSwitcherValue({ ...state, view: null })).toBe('all')
  })
})

describe('changeFromViewSwitcher', () => {
  test('choosing all clears the fixed view', () => {
    expect(changeFromViewSwitcher(definition, 'all', 'views')).toEqual({
      type: 'view',
      view: null,
    })
  })

  test('choosing a fixed view selects that view', () => {
    expect(changeFromViewSwitcher(definition, 'team', 'views')).toEqual({
      type: 'view',
      view: 'team',
    })
  })

  test('choosing a saved view selects it by its own id, without the prefix', () => {
    expect(changeFromViewSwitcher(definition, 'saved:abc', 'saved')).toEqual({
      type: 'savedView',
      savedViewId: 'abc',
    })
  })

  test('a saved view named all is a saved view, not the all choice', () => {
    expect(changeFromViewSwitcher(definition, 'saved:all', 'saved')).toEqual({
      type: 'savedView',
      savedViewId: 'all',
    })
  })

  test('the value of the state after choosing a view is that view', () => {
    const afterSaved = nextCollectionViewState(
      definition,
      state,
      changeFromViewSwitcher(definition, 'saved:abc', 'saved'),
    )
    expect(collectionViewSwitcherValue(afterSaved)).toBe('saved:abc')
    const afterFixed = nextCollectionViewState(
      definition,
      afterSaved,
      changeFromViewSwitcher(definition, 'team', 'views'),
    )
    expect(collectionViewSwitcherValue(afterFixed)).toBe('team')
    const afterAll = nextCollectionViewState(
      definition,
      afterFixed,
      changeFromViewSwitcher(definition, 'all', 'views'),
    )
    expect(collectionViewSwitcherValue(afterAll)).toBe('all')
  })

  test('the initial state shows the view the definition starts on', () => {
    const initial = initialCollectionViewState(definition)
    expect(collectionViewSwitcherValue(initial)).toBe(initial.view ?? 'all')
  })
})

describe('actionFromViewSwitcher', () => {
  const operations: ViewSwitcherActionName[] = [
    'rename',
    'duplicate',
    'delete',
    'update',
  ]

  for (const operation of operations) {
    test(`${operation} on a saved view becomes one savedView action`, () => {
      expect(actionFromViewSwitcher('saved:abc', operation)).toEqual({
        type: 'savedView',
        operation,
        savedViewId: 'abc',
      })
    })
  }

  test('create becomes one savedView action with no saved view id', () => {
    expect(actionFromViewSwitcher(null, 'create')).toEqual({
      type: 'savedView',
      operation: 'create',
      savedViewId: null,
    })
  })

  test('is an action, never a state change', () => {
    const results = [...operations, 'create' as const].map((operation) =>
      actionFromViewSwitcher(
        operation === 'create' ? null : 'saved:abc',
        operation,
      ),
    )
    for (const result of results) {
      expect(result.type).toBe('savedView')
      expect(Object.keys(result).sort()).toEqual([
        'operation',
        'savedViewId',
        'type',
      ])
    }
  })
})
