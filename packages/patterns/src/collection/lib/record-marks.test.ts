import { describe, expect, test } from 'bun:test'
import type { CollectionDefinition, CollectionType } from '../types/definition'
import { defineCollection } from './define-collection'
import { hasMark, withRecordMarks } from './record-marks'
import { resolveCollectionTexts } from './resolve-collection-texts'
import {
  collectionHasRowActions,
  resolveCollectionRowActions,
} from './row-actions'
import { enVocabularyLabels } from '@tc96/primitives/lib/vocabulary'

interface Task {
  readonly id: string
  readonly name: string
  readonly locked: boolean
  readonly pinned?: boolean
  readonly starred?: boolean
}

const base = {
  key: 'tasks',
  record: {
    type: {} as CollectionType<Task>,
    key: 'id',
    label: 'name',
    favorite: { field: 'starred' },
    pin: { field: 'pinned', when: { locked: false } },
  },
  layouts: {
    datatable: true,
    gallery: true,
    kanban: { groupBy: 'name' },
    calendar: true,
  },
  columns: [{ id: 'name' }],
  groupings: { name: { field: 'name', options: ['One'] } },
  actions: {
    archive: { on: 'selection' },
    delete: { on: 'selection', tone: 'destructive' },
  },
  selection: true,
  labels: {
    columns: { name: 'Name' },
    actions: { archive: 'Archive', delete: 'Delete' },
    groupings: { name: 'Name' },
    options: { name: { One: 'One' } },
  },
} as const satisfies CollectionDefinition

const expand = (definition: CollectionDefinition) =>
  withRecordMarks(
    definition,
    resolveCollectionTexts(definition, enVocabularyLabels),
  )

const task: Task = { id: 't1', locked: false, name: 'One' }

const menuOf = (
  definition: CollectionDefinition,
  record: Task,
  layout: 'calendar' | 'datatable' | 'gallery' | 'kanban',
) =>
  resolveCollectionRowActions(
    expand(definition),
    record,
    undefined,
    undefined,
    layout,
  ).map(({ id }) => id)

describe('withRecordMarks', () => {
  test('returns a definition without marks as it is', () => {
    const { favorite: _favorite, pin: _pin, ...record } = base.record
    const plain: CollectionDefinition = { ...base, record }
    expect(expand(plain)).toBe(plain)
  })

  test('adds the actions to the selection bar, before the destructive one', () => {
    const { actions = {} } = expand(base)
    expect(Object.keys(actions)).toEqual([
      'archive',
      'favorite',
      'unfavorite',
      'pin',
      'unpin',
      'delete',
    ])
    expect(actions.favorite?.on).toBe('selection')
    expect(actions.unpin).toMatchObject({ toggleOf: 'pin' })
  })

  test('adds the actions before the ones under More actions', () => {
    const { actions = {} } = expand({
      ...base,
      actions: {
        archive: { on: 'selection' },
        share: { menu: 'more', on: 'selection' },
        delete: { on: 'selection', tone: 'destructive' },
      },
    })
    expect(Object.keys(actions)).toEqual([
      'archive',
      'favorite',
      'unfavorite',
      'pin',
      'unpin',
      'share',
      'delete',
    ])
  })

  test('adds the favorites as the last view of the switcher, and no filter', () => {
    const { filters, labels, views } = expand({
      ...base,
      views: { all: true, items: ['mine'] },
      labels: { ...base.labels, views: { all: 'All', mine: 'Mine' } },
    })
    expect(views).toEqual({ all: true, items: ['mine', 'favorite'] })
    expect(labels.views?.favorite).toBe('Favorites')
    expect(filters?.favorite).toBeUndefined()
  })

  test('keeps the favorites a filter when no other view would clear them', () => {
    const { filters, views } = expand({ ...base, views: { saved: true } })
    expect(views).toEqual({ saved: true })
    expect(filters?.favorite?.options).toEqual(['true'])
  })

  test('without a switcher, adds the favorites filter and its label', () => {
    const { filters, labels } = expand(base)
    expect(filters?.favorite?.options).toEqual(['true'])
    expect(labels.filters?.favorite).toBe('Favorites')
  })
})

describe('the marks in the menu of a record', () => {
  test('stay out of the rows when the records can be selected', () => {
    expect(menuOf(base, task, 'datatable')).toEqual([])
    expect(collectionHasRowActions(expand(base), 'datatable')).toBe(false)
  })

  test('are in the menu of a kanban card, by the state of the record', () => {
    expect(menuOf(base, task, 'kanban')).toEqual(['favorite', 'pin'])
    expect(
      menuOf(base, { ...task, pinned: true, starred: true }, 'kanban'),
    ).toEqual(['unfavorite', 'unpin'])
  })

  test('follow the `when` of the mark', () => {
    expect(menuOf(base, { ...task, locked: true }, 'kanban')).toEqual([
      'favorite',
    ])
  })

  test('are in the menu of a gallery card, with the actions of the selection', () => {
    expect(menuOf(base, task, 'gallery')).toEqual([
      'archive',
      'favorite',
      'pin',
      'delete',
    ])
  })

  test('are never on the calendar', () => {
    expect(menuOf(base, task, 'calendar')).toEqual([])
  })

  test('are in the row menu of a collection without selection', () => {
    const { selection: _selection, ...rest } = base
    expect(menuOf({ ...rest, actions: {} }, task, 'datatable')).toEqual([
      'favorite',
      'pin',
    ])
  })
})

test('a missing field is off', () => {
  expect(hasMark({ field: 'pinned' }, task)).toBe(false)
  expect(hasMark({ field: 'pinned' }, { ...task, pinned: true })).toBe(true)
})

test('an action of the definition cannot take the id of a mark', () => {
  const taken: CollectionDefinition = {
    ...base,
    actions: { pin: { on: 'row' } },
    labels: { ...base.labels, actions: { pin: 'Pin' } },
  }
  expect(() => defineCollection(taken as never)).toThrow()
})

test('a view of the definition cannot take the id of the favorites', () => {
  const taken: CollectionDefinition = {
    ...base,
    views: { all: true, items: ['favorite'] },
    labels: { ...base.labels, views: { all: 'All', favorite: 'Mine' } },
  }
  expect(() => defineCollection(taken as never)).toThrow(/views\.items/)
})
