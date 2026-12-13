import { describe, expect, test } from 'bun:test'

import type { CollectionDefinition, CollectionType } from '../types/definition'
import type { CollectionState } from '../types/state'
import { headerSortChange } from './header-sort'
import { initialCollectionState } from './initial-collection-state'
import { changeFromViewSettings } from './view-settings-bridge'

interface Campaign {
  readonly id: string
  readonly name: string
}

const definition = {
  key: 'campaigns',
  record: {
    type: {} as CollectionType<Campaign>,
    key: 'id',
    label: 'name',
  },
  layouts: { datatable: true },
  columns: [
    { id: 'name', sort: 'name' },
    { id: 'spend', sort: 'spend' },
  ],
  sorts: ['name', 'spend'],
  defaults: { sort: { id: 'spend', direction: 'desc' } },
  labels: {
    columns: { name: 'Name', spend: 'Spend' },
    sorts: { name: 'Name', spend: 'Spend' },
  },
} as const satisfies CollectionDefinition

const initial = initialCollectionState(definition) as unknown as CollectionState

describe('headerSortChange', () => {
  test('flips the direction when the header sorts by the sort on screen', () => {
    expect(headerSortChange(definition, initial.sort, 'spend')).toEqual({
      type: 'sort',
      sort: { id: 'spend', direction: 'asc' },
    })
    expect(
      headerSortChange(definition, { id: 'spend', direction: 'asc' }, 'spend'),
    ).toEqual({ type: 'sort', sort: { id: 'spend', direction: 'desc' } })
  })

  test('picks another sort ascending, as the display menu does', () => {
    const change = headerSortChange(definition, initial.sort, 'name')
    expect(change).toEqual({
      type: 'sort',
      sort: { id: 'name', direction: 'asc' },
    })
    expect(
      changeFromViewSettings(
        definition,
        initial as never,
        { sort: 'name' },
        {
          reason: 'item',
          id: 'sort',
        },
      ),
    ).toEqual(change as never)
  })

  test('picks the default sort in its default direction, as the display menu does', () => {
    const change = headerSortChange(
      definition,
      { id: 'name', direction: 'asc' },
      'spend',
    )
    expect(change).toEqual({
      type: 'sort',
      sort: { id: 'spend', direction: 'desc' },
    })
  })

  test('picks a sort when the screen has none', () => {
    expect(headerSortChange(definition, null, 'name')).toEqual({
      type: 'sort',
      sort: { id: 'name', direction: 'asc' },
    })
  })
})

describe('headerSortChange: named orders only', () => {
  const named = { ...definition, sortDirection: false } as const

  test('keeps the direction of the sort instead of flipping it', () => {
    expect(headerSortChange(named, initial.sort, 'spend')).toEqual({
      type: 'sort',
      sort: { id: 'spend', direction: 'desc' },
    })
  })
})
