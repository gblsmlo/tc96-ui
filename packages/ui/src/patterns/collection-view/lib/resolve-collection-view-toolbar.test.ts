import { describe, expect, test } from 'bun:test'

import type {
  CollectionViewInput,
  CollectionViewType,
} from '../types/definition'
import { resolveCollectionViewTexts } from './resolve-collection-view-texts'
import { resolveCollectionViewToolbar } from './resolve-collection-view-toolbar'

interface Request {
  readonly id: string
  readonly title: string
}

const record = {
  type: {} as CollectionViewType<Request>,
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
} as const satisfies CollectionViewInput

const withSavedViews = {
  ...withViews,
  views: { all: true, items: ['mine', 'team'], saved: true },
  savePreference: true,
} as const satisfies CollectionViewInput

const withoutAll = {
  ...withViews,
  views: { items: ['mine', 'team'] },
  labels: {
    columns: { title: 'Title' },
    sorts: { newest: 'Newest' },
    views: { mine: 'Mine', team: 'Team' },
  },
} as const satisfies CollectionViewInput

const minimal = {
  key: 'requests',
  record,
  layouts: { datatable: true },
  columns: [{ id: 'title' }],
  labels: { columns: { title: 'Title' } },
} as const satisfies CollectionViewInput

function groupIds(
  description: ReturnType<typeof resolveCollectionViewToolbar>,
): readonly string[] {
  return description.switcher?.groups.map((group) => group.id) ?? []
}

describe('resolveCollectionViewToolbar: saved views', () => {
  test('has no saved group without views.saved', () => {
    const texts = resolveCollectionViewTexts(withViews, 'pt-BR')
    const toolbar = resolveCollectionViewToolbar(withViews, texts)
    expect(groupIds(toolbar)).not.toContain('saved')
  })

  test('has a saved group offering rename, duplicate, delete and update with views.saved', () => {
    const texts = resolveCollectionViewTexts(withSavedViews, 'pt-BR')
    const toolbar = resolveCollectionViewToolbar(withSavedViews, texts)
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
    const texts = resolveCollectionViewTexts(withSavedViews, 'pt-BR')
    const toolbar = resolveCollectionViewToolbar(withSavedViews, texts)
    expect(groupIds(toolbar)).toContain('views')
  })
})

describe('resolveCollectionViewToolbar: fixed views', () => {
  test('lists all first when views.all is set, then the declared views, with their labels', () => {
    const texts = resolveCollectionViewTexts(withViews, 'pt-BR')
    const toolbar = resolveCollectionViewToolbar(withViews, texts)
    const fixed = toolbar.switcher?.groups.find((group) => group.id === 'views')
    expect(fixed?.views?.map((view) => [view.id, view.label])).toEqual([
      ['all', 'Everything'],
      ['mine', 'Mine'],
      ['team', 'Team'],
    ])
  })

  test('lists only the declared views when views.all is not set', () => {
    const texts = resolveCollectionViewTexts(withoutAll, 'pt-BR')
    const toolbar = resolveCollectionViewToolbar(withoutAll, texts)
    const fixed = toolbar.switcher?.groups.find((group) => group.id === 'views')
    expect(fixed?.views?.map((view) => view.id)).toEqual(['mine', 'team'])
  })

  test('lists only all when the definition declares no view items', () => {
    const allOnly = {
      ...withViews,
      views: { all: true },
      labels: { ...withViews.labels, views: { all: 'Everything' } },
    } as const satisfies CollectionViewInput
    const texts = resolveCollectionViewTexts(allOnly, 'pt-BR')
    const toolbar = resolveCollectionViewToolbar(allOnly, texts)
    const fixed = toolbar.switcher?.groups.find((group) => group.id === 'views')
    expect(fixed?.views?.map((view) => view.id)).toEqual(['all'])
  })

  test('has no switcher when the definition declares no views', () => {
    const texts = resolveCollectionViewTexts(minimal, 'pt-BR')
    expect(resolveCollectionViewToolbar(minimal, texts).switcher).toBeNull()
  })
})

describe('resolveCollectionViewToolbar: heading, settings and preference', () => {
  test('shows the heading the texts carry', () => {
    const texts = resolveCollectionViewTexts(withViews, 'pt-BR')
    expect(resolveCollectionViewToolbar(withViews, texts).title).toBe(
      'Requests',
    )
  })

  test('shows no heading when the texts carry none', () => {
    const texts = resolveCollectionViewTexts(minimal, 'pt-BR')
    expect(resolveCollectionViewToolbar(minimal, texts).title).toBeFalsy()
  })

  test('offers the preference save only when the definition asks for it', () => {
    const asked = resolveCollectionViewTexts(withSavedViews, 'pt-BR')
    const notAsked = resolveCollectionViewTexts(withViews, 'pt-BR')
    expect(
      resolveCollectionViewToolbar(withSavedViews, asked).savePreference,
    ).toBe(true)
    expect(
      resolveCollectionViewToolbar(withViews, notAsked).savePreference,
    ).toBe(false)
  })
})

describe('resolveCollectionViewToolbar: create', () => {
  test('offers no create button without definition.create', () => {
    const texts = resolveCollectionViewTexts(minimal, 'pt-BR')
    expect(resolveCollectionViewToolbar(minimal, texts).create).toBeNull()
  })

  test('offers a plain create button named by texts.create without options', () => {
    const plain = {
      ...minimal,
      create: {},
      texts: { create: 'New request' },
    } as const satisfies CollectionViewInput
    const texts = resolveCollectionViewTexts(plain, 'pt-BR')
    expect(resolveCollectionViewToolbar(plain, texts).create).toEqual({
      label: 'New request',
      options: [],
    })
  })

  test('lists the create options in order with labels.create, the id when unlabeled', () => {
    const withOptions = {
      ...minimal,
      create: { options: ['bug', 'idea'] },
      labels: { ...minimal.labels, create: { bug: 'Bug report' } },
    } as const satisfies CollectionViewInput
    const texts = resolveCollectionViewTexts(withOptions, 'en')
    expect(resolveCollectionViewToolbar(withOptions, texts).create).toEqual({
      label: 'New',
      options: [
        { id: 'bug', label: 'Bug report' },
        { id: 'idea', label: 'idea' },
      ],
    })
  })
})
