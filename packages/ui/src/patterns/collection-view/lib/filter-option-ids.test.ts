import { describe, expect, test } from 'bun:test'

import type {
  CollectionViewInput,
  CollectionViewType,
} from '../types/definition'
import type { CollectionViewState } from '../types/state'
import { filterOptionIds } from './filter-option-ids'

interface Request {
  readonly id: string
  readonly title: string
}

function make<const D extends CollectionViewInput>(definition: D): D {
  return definition
}

const definition = make({
  key: 'requests',
  record: {
    type: {} as CollectionViewType<Request>,
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  views: { items: ['mine', 'team'] },
  columns: [{ id: 'title' }],
  filters: {
    status: { options: ['open', 'closed'] },
    empty: { options: [] },
    kind: {
      options: {
        by: 'view',
        map: { mine: ['bug', 'task'], team: ['task', 'spike'] },
      },
    },
    tag: {
      options: {
        by: 'kind',
        map: { bug: ['ui', 'api'], task: ['chore', 'ui'] },
      },
    },
    label: { options: 'labelsCatalog' },
  },
  labels: {
    columns: { title: 'Title' },
    filters: {
      status: 'Status',
      empty: 'Empty',
      kind: 'Kind',
      tag: 'Tag',
      label: 'Label',
    },
    views: { mine: 'Mine', team: 'Team' },
  },
})

const state: CollectionViewState = {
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

function sorted(ids: readonly string[] | null): string[] | null {
  return ids ? [...ids].sort() : null
}

describe('filterOptionIds: a literal list', () => {
  test('is the list itself', () => {
    expect(filterOptionIds(definition, state, 'status')).toEqual([
      'open',
      'closed',
    ])
  })

  test('is the empty list when the list is empty', () => {
    expect(filterOptionIds(definition, state, 'empty')).toEqual([])
  })
})

describe('filterOptionIds: a catalog name', () => {
  test('is unknown without the catalogs', () => {
    expect(filterOptionIds(definition, state, 'label')).toBeNull()
  })

  test('is unknown when the catalogs do not hold that name', () => {
    expect(filterOptionIds(definition, state, 'label', {})).toBeNull()
  })

  test('is the ids of the catalog options when the catalogs hold the name', () => {
    const catalogs = {
      labelsCatalog: [
        { id: 'a', label: 'A' },
        { id: 'b', label: 'B' },
      ],
    }
    expect(filterOptionIds(definition, state, 'label', catalogs)).toEqual([
      'a',
      'b',
    ])
  })
})

describe('filterOptionIds: options by view', () => {
  test('is the list of the active view', () => {
    expect(
      filterOptionIds(definition, { ...state, view: 'mine' }, 'kind'),
    ).toEqual(['bug', 'task'])
    expect(
      filterOptionIds(definition, { ...state, view: 'team' }, 'kind'),
    ).toEqual(['task', 'spike'])
  })

  test('is the union of every list when no view is active', () => {
    const ids = filterOptionIds(definition, { ...state, view: null }, 'kind')
    expect(sorted(ids)).toEqual(['bug', 'spike', 'task'])
  })
})

describe('filterOptionIds: options by another filter', () => {
  test('is the list of the single parent value', () => {
    const ids = filterOptionIds(
      definition,
      { ...state, filters: { kind: 'bug' } },
      'tag',
    )
    expect(ids).toEqual(['ui', 'api'])
  })

  test('is the union of the lists of every parent value', () => {
    const ids = filterOptionIds(
      definition,
      { ...state, filters: { kind: ['bug', 'task'] } },
      'tag',
    )
    expect(sorted(ids)).toEqual(['api', 'chore', 'ui'])
  })

  test('is the union of every list when the parent is not set', () => {
    const ids = filterOptionIds(definition, state, 'tag')
    expect(sorted(ids)).toEqual(['api', 'chore', 'ui'])
  })
})
