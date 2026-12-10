import { describe, expect, test } from 'bun:test'

import type {
  CollectionViewInput,
  CollectionViewType,
} from '../types/definition'
import { collectionViewOptionLabel } from './option-label'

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
} as const satisfies CollectionViewInput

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

describe('collectionViewOptionLabel: the catalog first', () => {
  test('uses the catalog option label when the member names a catalog', () => {
    expect(
      collectionViewOptionLabel(definition, 'owner', 'ana', catalogs),
    ).toBe('Ana Souza')
    expect(
      collectionViewOptionLabel(definition, 'assign', 'bia', catalogs),
    ).toBe('Bia Lima')
  })

  test('prefers the catalog over labels.options', () => {
    expect(
      collectionViewOptionLabel(definition, 'label', 'urgent', catalogs),
    ).toBe('Urgent (from catalog)')
  })
})

describe('collectionViewOptionLabel: labels.options second', () => {
  test('uses labels.options for a literal list', () => {
    expect(collectionViewOptionLabel(definition, 'status', 'open')).toBe(
      'Open now',
    )
  })

  test('uses labels.options for options keyed by another member', () => {
    expect(collectionViewOptionLabel(definition, 'kind', 'bug')).toBe(
      'Bug report',
    )
  })

  test('uses labels.options when the catalog is missing or lacks the option', () => {
    expect(collectionViewOptionLabel(definition, 'label', 'urgent')).toBe(
      'Urgent (from labels)',
    )
    expect(
      collectionViewOptionLabel(definition, 'label', 'fallback', catalogs),
    ).toBe('Fallback label')
  })
})

describe('collectionViewOptionLabel: the id last', () => {
  test('gives the option id when no label names it', () => {
    expect(collectionViewOptionLabel(definition, 'status', 'closed')).toBe(
      'closed',
    )
    expect(collectionViewOptionLabel(definition, 'plain', 'b')).toBe('b')
    expect(collectionViewOptionLabel(definition, 'tier', 'gold')).toBe('gold')
    expect(collectionViewOptionLabel(definition, 'tag', 'x')).toBe('x')
  })

  test('gives the option id when a catalog member has no catalogs or no such option', () => {
    expect(collectionViewOptionLabel(definition, 'owner', 'ana')).toBe('ana')
    expect(
      collectionViewOptionLabel(definition, 'owner', 'zed', catalogs),
    ).toBe('zed')
  })
})
