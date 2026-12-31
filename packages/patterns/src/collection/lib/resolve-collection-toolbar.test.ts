import { describe, expect, test } from 'bun:test'

import type { CollectionDefinition, CollectionType } from '../types/definition'
import { resolveCollectionTexts } from './resolve-collection-texts'
import { resolveCollectionToolbar } from './resolve-collection-toolbar'
import { testVocabulary } from '../../locale/test/vocabulary'
import { enVocabularyLabels } from '@tc96/primitives/lib/vocabulary'

interface Request {
  readonly id: string
  readonly title: string
}

const record = {
  type: {} as CollectionType<Request>,
  key: 'id',
  label: 'title',
} as const

const withViews = {
  key: 'requests',
  record,
  layouts: { datatable: true },
  views: { all: true, items: ['mine', 'team'] },
  columns: [{ id: 'title' }],
  sorts: ['newest'],
  labels: {
    columns: { title: 'Title' },
    sorts: { newest: 'Newest' },
    views: { all: 'Everything', mine: 'Mine', team: 'Team' },
  },
  texts: { title: 'Requests' },
} as const satisfies CollectionDefinition

const withSavedViews = {
  ...withViews,
  views: { all: true, items: ['mine', 'team'], saved: true },
  savePreference: true,
} as const satisfies CollectionDefinition

const withoutAll = {
  ...withViews,
  views: { items: ['mine', 'team'] },
  labels: {
    columns: { title: 'Title' },
    sorts: { newest: 'Newest' },
    views: { mine: 'Mine', team: 'Team' },
  },
} as const satisfies CollectionDefinition

const minimal = {
  key: 'requests',
  record,
  layouts: { datatable: true },
  columns: [{ id: 'title' }],
  labels: { columns: { title: 'Title' } },
} as const satisfies CollectionDefinition

function groupIds(
  description: ReturnType<typeof resolveCollectionToolbar>,
): readonly string[] {
  return description.switcher?.groups.map((group) => group.id) ?? []
}

describe('resolveCollectionToolbar: saved views', () => {
  test('has no saved group without views.saved', () => {
    const texts = resolveCollectionTexts(withViews, testVocabulary)
    const toolbar = resolveCollectionToolbar(withViews, texts)
    expect(groupIds(toolbar)).not.toContain('saved')
  })

  test('has a saved group offering rename, duplicate, delete and update with views.saved', () => {
    const texts = resolveCollectionTexts(withSavedViews, testVocabulary)
    const toolbar = resolveCollectionToolbar(withSavedViews, texts)
    const saved = toolbar.switcher?.groups.find((group) => group.id === 'saved')
    expect(saved).toBeDefined()
    expect([...(saved?.actions ?? [])].sort()).toEqual([
      'delete',
      'duplicate',
      'rename',
      'update',
    ])
  })

  test('keeps the fixed views group when saved views are offered', () => {
    const texts = resolveCollectionTexts(withSavedViews, testVocabulary)
    const toolbar = resolveCollectionToolbar(withSavedViews, texts)
    expect(groupIds(toolbar)).toContain('views')
  })
})

describe('resolveCollectionToolbar: fixed views', () => {
  test('lists all first when views.all is set, then the declared views, with their labels', () => {
    const texts = resolveCollectionTexts(withViews, testVocabulary)
    const toolbar = resolveCollectionToolbar(withViews, texts)
    const fixed = toolbar.switcher?.groups.find((group) => group.id === 'views')
    expect(fixed?.views?.map((view) => [view.id, view.label])).toEqual([
      ['all', 'Everything'],
      ['mine', 'Mine'],
      ['team', 'Team'],
    ])
  })

  test('lists only the declared views when views.all is not set', () => {
    const texts = resolveCollectionTexts(withoutAll, testVocabulary)
    const toolbar = resolveCollectionToolbar(withoutAll, texts)
    const fixed = toolbar.switcher?.groups.find((group) => group.id === 'views')
    expect(fixed?.views?.map((view) => view.id)).toEqual(['mine', 'team'])
  })

  test('lists only all when the definition declares no view items', () => {
    const allOnly = {
      ...withViews,
      views: { all: true },
      labels: { ...withViews.labels, views: { all: 'Everything' } },
    } as const satisfies CollectionDefinition
    const texts = resolveCollectionTexts(allOnly, testVocabulary)
    const toolbar = resolveCollectionToolbar(allOnly, texts)
    const fixed = toolbar.switcher?.groups.find((group) => group.id === 'views')
    expect(fixed?.views?.map((view) => view.id)).toEqual(['all'])
  })

  test('has no switcher when the definition declares no views', () => {
    const texts = resolveCollectionTexts(minimal, testVocabulary)
    expect(resolveCollectionToolbar(minimal, texts).switcher).toBeNull()
  })
})

describe('resolveCollectionToolbar: heading, settings and preference', () => {
  test('shows the heading the texts carry', () => {
    const texts = resolveCollectionTexts(withViews, testVocabulary)
    expect(resolveCollectionToolbar(withViews, texts).title).toBe('Requests')
  })

  test('shows no heading when the texts carry none', () => {
    const texts = resolveCollectionTexts(minimal, testVocabulary)
    expect(resolveCollectionToolbar(minimal, texts).title).toBeFalsy()
  })

  test('offers the preference save only when the definition asks for it', () => {
    const asked = resolveCollectionTexts(withSavedViews, testVocabulary)
    const notAsked = resolveCollectionTexts(withViews, testVocabulary)
    expect(resolveCollectionToolbar(withSavedViews, asked).savePreference).toBe(
      true,
    )
    expect(resolveCollectionToolbar(withViews, notAsked).savePreference).toBe(
      false,
    )
  })
})

describe('resolveCollectionToolbar: create', () => {
  test('offers no create button without definition.create', () => {
    const texts = resolveCollectionTexts(minimal, testVocabulary)
    expect(resolveCollectionToolbar(minimal, texts).create).toBeNull()
  })

  test('offers a plain create button named by texts.create without options', () => {
    const plain = {
      ...minimal,
      create: {},
      texts: { create: 'New request' },
    } as const satisfies CollectionDefinition
    const texts = resolveCollectionTexts(plain, testVocabulary)
    expect(resolveCollectionToolbar(plain, texts).create).toEqual({
      label: 'New request',
      options: [],
    })
  })

  test('lists the create options in order with labels.create, the id when unlabeled', () => {
    const withOptions = {
      ...minimal,
      create: { options: ['bug', 'idea'] },
      labels: { ...minimal.labels, create: { bug: 'Bug report' } },
    } as const satisfies CollectionDefinition
    const texts = resolveCollectionTexts(withOptions, enVocabularyLabels)
    expect(resolveCollectionToolbar(withOptions, texts).create).toEqual({
      label: 'New',
      options: [
        { id: 'bug', label: 'Bug report' },
        { id: 'idea', label: 'idea' },
      ],
    })
  })
})
