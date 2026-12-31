import { describe, expect, test } from 'bun:test'

import { projectCollection } from '../../layout-shared/lib/project-collection'
import type { CollectionDefinition, CollectionType } from '../types/definition'
import { collectionGroupings } from './collection-groupings'
import { resolveCollectionTexts } from './resolve-collection-texts'
import { enVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
import { testVocabulary } from '../../locale/test/vocabulary'

interface Request {
  readonly id: string
  readonly title: string
  readonly area: string | null
  readonly owner?: string
  readonly tier: number | null
}

const definition = {
  key: 'requests',
  record: {
    type: {} as CollectionType<Request>,
    key: 'id',
    label: 'title',
  },
  layouts: { list: true, kanban: { groupBy: 'area' } },
  columns: [{ id: 'title' }],
  groupings: {
    area: { field: 'area', options: 'areas' },
    owner: { field: 'owner', options: ['ana', 'bia'] },
    tier: { field: 'tier', options: ['1', '2'] },
  },
  labels: {
    columns: { title: 'Title' },
    groupings: { area: 'Área', owner: 'Responsável', tier: 'Nível' },
    options: { owner: { ana: 'Ana Souza', bia: 'Bia Lima' } },
  },
} as const satisfies CollectionDefinition

const catalogs = {
  areas: [
    { id: 'legal', label: 'Jurídico' },
    { id: 'finance', label: 'Financeiro' },
  ],
}

const records: Request[] = [
  { area: 'finance', id: 'r1', owner: 'bia', tier: 2, title: 'One' },
  { area: null, id: 'r2', tier: null, title: 'Two' },
  { area: 'legal', id: 'r3', owner: 'ana', tier: 1, title: 'Three' },
  { area: 'finance', id: 'r4', owner: 'ana', tier: 2, title: 'Four' },
]

function project(groupBy: string, vocabulary = testVocabulary) {
  const texts = resolveCollectionTexts(definition, vocabulary)
  return projectCollection(
    {
      getKey: (record: Request) => record.id,
      getLabel: (record: Request) => record.title,
      groupings: collectionGroupings<typeof definition, Request>(
        definition,
        catalogs,
        texts.noGroupValue,
        'pt-BR',
      ),
      records,
    },
    groupBy,
  )
}

const summary = (groups: ReturnType<typeof project>) =>
  groups.map((group) => ({
    label: group.label,
    records: group.records.map((record) => record.id),
    value: group.value,
  }))

describe('collectionGroupings: whole groups from the definition', () => {
  test('a catalog grouping keeps the catalog order and labels, and gathers records that are not next to each other', () => {
    expect(summary(project('area'))).toEqual([
      { label: 'Jurídico', records: ['r3'], value: 'legal' },
      { label: 'Financeiro', records: ['r1', 'r4'], value: 'finance' },
      { label: '[No área]', records: ['r2'], value: null },
    ])
  })

  test('a literal grouping takes its option labels from the definition and keeps an empty group', () => {
    expect(summary(project('owner'))).toEqual([
      { label: 'Ana Souza', records: ['r3', 'r4'], value: 'ana' },
      { label: 'Bia Lima', records: ['r1'], value: 'bia' },
      { label: '[No responsável]', records: ['r2'], value: null },
    ])
  })

  test('a number field is read as its string option id', () => {
    expect(summary(project('tier')).map((group) => group.records)).toEqual([
      ['r3'],
      ['r1', 'r4'],
      ['r2'],
    ])
  })

  test('the group of records without a value follows the vocabulary', () => {
    expect(project('area', enVocabularyLabels).at(-1)?.label).toBe('No área')
  })

  test('no record without a value, no group for it', () => {
    const groupings = collectionGroupings<typeof definition, Request>(
      definition,
      catalogs,
      'Sem {grouping}',
      'pt-BR',
    )
    const groups = projectCollection(
      {
        getKey: (record: Request) => record.id,
        getLabel: (record: Request) => record.title,
        groupings,
        records: records.filter((record) => record.area !== null),
      },
      'area',
    )
    expect(groups.map((group) => group.value)).toEqual(['legal', 'finance'])
  })
})
