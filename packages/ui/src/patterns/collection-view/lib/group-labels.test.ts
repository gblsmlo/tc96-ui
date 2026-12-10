import { describe, expect, test } from 'bun:test'

import type {
  CollectionViewInput,
  CollectionViewType,
} from '../types/definition'
import { collectionViewGroupLabels } from './group-labels'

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
  columns: [{ id: 'title' }],
  groupings: {
    owner: { field: 'owner', options: 'people' },
    team: { field: 'team', options: 'teams' },
    tier: { field: 'tier', options: ['gold', 'silver'] },
  },
  labels: {
    columns: { title: 'Title' },
    groupings: { owner: 'Owner', team: 'Team', tier: 'Tier' },
  },
} as const satisfies CollectionViewInput

const catalogs = {
  people: [
    { id: 'ana', label: 'Ana Souza' },
    { id: 'bia', label: 'Bia Lima' },
  ],
  teams: [
    { id: 'ana', label: 'Team Ana' },
    { id: 'ops', label: 'Operations' },
  ],
}

describe('collectionViewGroupLabels: a catalog grouping', () => {
  const labels = collectionViewGroupLabels(definition, 'owner', catalogs)

  test('maps a group id to the label the table shows for the group', () => {
    expect(labels.labelOf('ana')).toBe('Ana Souza')
    expect(labels.labelOf('bia')).toBe('Bia Lima')
  })

  test('maps a group label back to the group id', () => {
    expect(labels.idOf('Ana Souza')).toBe('ana')
    expect(labels.idOf('Bia Lima')).toBe('bia')
  })

  test('maps every option to its label and back to the same id', () => {
    for (const option of catalogs.people) {
      expect(labels.idOf(labels.labelOf(option.id))).toBe(option.id)
    }
  })

  test('shows the id of a group the catalog does not know', () => {
    expect(labels.labelOf('zed')).toBe('zed')
  })

  test('finds no id for a label nothing shows', () => {
    expect(labels.idOf('Nobody')).toBeUndefined()
  })

  test('does not take an id for a label', () => {
    expect(labels.idOf('ana')).toBeUndefined()
  })
})

describe('collectionViewGroupLabels: each grouping has its own labels', () => {
  test('reads the catalog of the grouping asked for', () => {
    const owner = collectionViewGroupLabels(definition, 'owner', catalogs)
    const team = collectionViewGroupLabels(definition, 'team', catalogs)
    expect(owner.labelOf('ana')).toBe('Ana Souza')
    expect(team.labelOf('ana')).toBe('Team Ana')
    expect(team.idOf('Operations')).toBe('ops')
    expect(owner.idOf('Operations')).toBeUndefined()
  })
})

describe('collectionViewGroupLabels: a literal list grouping', () => {
  const labels = collectionViewGroupLabels(definition, 'tier')

  test('shows the option id as the label', () => {
    expect(labels.labelOf('gold')).toBe('gold')
    expect(labels.labelOf('silver')).toBe('silver')
  })

  test('maps the label back to the option id', () => {
    expect(labels.idOf('gold')).toBe('gold')
    expect(labels.idOf('bronze')).toBeUndefined()
  })
})

describe('collectionViewGroupLabels: a catalog grouping without its catalog', () => {
  test('shows the option id until the catalog arrives', () => {
    const labels = collectionViewGroupLabels(definition, 'owner')
    expect(labels.labelOf('ana')).toBe('ana')
  })
})

describe('collectionViewGroupLabels: a filter and a grouping with the same id', () => {
  const shared = {
    key: 'requests',
    record: {
      type: {} as CollectionViewType<Request>,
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
    },
  } as const satisfies CollectionViewInput

  test('labels a group with the catalog label, not the filter literal', () => {
    const labels = collectionViewGroupLabels(shared, 'owner', catalogs)
    expect(labels.labelOf('ana')).toBe('Ana Souza')
    expect(labels.labelOf('bia')).toBe('Bia Lima')
    expect(labels.idOf('Ana Souza')).toBe('ana')
  })

  test('keeps the catalog label when labels.options names the option too', () => {
    const withLabels = {
      ...shared,
      labels: { ...shared.labels, options: { owner: { ana: 'Literal Ana' } } },
    } as const satisfies CollectionViewInput
    const labels = collectionViewGroupLabels(withLabels, 'owner', catalogs)
    expect(labels.labelOf('ana')).toBe('Ana Souza')
  })
})
