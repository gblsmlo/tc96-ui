import { describe, expect, test } from 'bun:test'

import type { CollectionDefinition, CollectionType } from '../types/definition'
import { collectionOptionLabel } from './option-label'

interface Request {
  readonly id: string
  readonly title: string
}

const definition = {
  key: 'requests',
  record: {
    type: {} as CollectionType<Request>,
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  views: { items: ['mine', 'team'] },
  columns: [{ id: 'title' }],
  filters: {
    status: { options: ['open', 'closed'] },
    kind: {
      options: { by: 'view', map: { mine: ['bug'], team: ['task'] } },
    },
    label: { options: 'labelsCatalog' },
    plain: { options: ['a', 'b'] },
  },
  groupings: {
    owner: { field: 'owner', options: 'people' },
    tier: { field: 'tier', options: ['gold', 'silver'] },
  },
  actions: {
    assign: { on: 'selection', choices: 'people' },
    tag: { on: 'selection', choices: ['x', 'y'] },
  },
  labels: {
    columns: { title: 'Title' },
    filters: {
      status: 'Status',
      kind: 'Kind',
      label: 'Label',
      plain: 'Plain',
    },
    options: {
      status: { open: 'Open now' },
      kind: { bug: 'Bug report' },
      label: { urgent: 'Urgent (from labels)', fallback: 'Fallback label' },
    },
    groupings: { owner: 'Owner', tier: 'Tier' },
    actions: { assign: 'Assign', tag: 'Tag' },
    views: { mine: 'Mine', team: 'Team' },
  },
} as const satisfies CollectionDefinition

const catalogs = {
  labelsCatalog: [
    { id: 'urgent', label: 'Urgent (from catalog)' },
    { id: 'later', label: 'Later' },
  ],
  people: [
    { id: 'ana', label: 'Ana Souza' },
    { id: 'bia', label: 'Bia Lima' },
  ],
}

describe('collectionOptionLabel: the catalog first', () => {
  test('uses the catalog option label when the member names a catalog', () => {
    expect(collectionOptionLabel(definition, 'owner', 'ana', catalogs)).toBe(
      'Ana Souza',
    )
    expect(collectionOptionLabel(definition, 'assign', 'bia', catalogs)).toBe(
      'Bia Lima',
    )
  })

  test('prefers the catalog over labels.options', () => {
    expect(collectionOptionLabel(definition, 'label', 'urgent', catalogs)).toBe(
      'Urgent (from catalog)',
    )
  })
})

describe('collectionOptionLabel: labels.options second', () => {
  test('uses labels.options for a literal list', () => {
    expect(collectionOptionLabel(definition, 'status', 'open')).toBe('Open now')
  })

  test('uses labels.options for options keyed by another member', () => {
    expect(collectionOptionLabel(definition, 'kind', 'bug')).toBe('Bug report')
  })

  test('uses labels.options when the catalog is missing or lacks the option', () => {
    expect(collectionOptionLabel(definition, 'label', 'urgent')).toBe(
      'Urgent (from labels)',
    )
    expect(
      collectionOptionLabel(definition, 'label', 'fallback', catalogs),
    ).toBe('Fallback label')
  })
})

describe('collectionOptionLabel: the id last', () => {
  test('gives the option id when no label names it', () => {
    expect(collectionOptionLabel(definition, 'status', 'closed')).toBe('closed')
    expect(collectionOptionLabel(definition, 'plain', 'b')).toBe('b')
    expect(collectionOptionLabel(definition, 'tier', 'gold')).toBe('gold')
    expect(collectionOptionLabel(definition, 'tag', 'x')).toBe('x')
  })

  test('gives the option id when a catalog member has no catalogs or no such option', () => {
    expect(collectionOptionLabel(definition, 'owner', 'ana')).toBe('ana')
    expect(collectionOptionLabel(definition, 'owner', 'zed', catalogs)).toBe(
      'zed',
    )
  })
})

describe('collectionOptionLabel: a filter and a grouping with the same id', () => {
  const shared = {
    key: 'requests',
    record: {
      type: {} as CollectionType<Request>,
      key: 'id',
      label: 'title',
    },
    layouts: { datatable: true },
    columns: [{ id: 'title' }],
    filters: { owner: { options: ['ana', 'bia'] } },
    groupings: { owner: { field: 'owner', options: 'people' } },
    labels: {
      columns: { title: 'Title' },
      filters: { owner: 'Owner' },
      groupings: { owner: 'Owner' },
      options: { owner: { ana: 'Literal Ana' } },
    },
  } as const satisfies CollectionDefinition

  test('a group label is the catalog label', () => {
    expect(
      collectionOptionLabel(shared, 'owner', 'ana', catalogs, 'grouping'),
    ).toBe('Ana Souza')
  })

  test('a filter option label comes from labels.options, then the id', () => {
    expect(
      collectionOptionLabel(shared, 'owner', 'ana', catalogs, 'filter'),
    ).toBe('Literal Ana')
    expect(
      collectionOptionLabel(shared, 'owner', 'bia', catalogs, 'filter'),
    ).toBe('bia')
  })
})
