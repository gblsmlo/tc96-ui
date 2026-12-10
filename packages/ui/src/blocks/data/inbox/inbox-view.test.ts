import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import {
  extendCollectionView,
  initialCollectionViewState,
  nextCollectionViewState,
} from '@tc96/ui/patterns/collection-view/core'
import { inboxView } from './inbox-view'

describe('inboxView', () => {
  it('stays React-free across its module graph', () => {
    const files = [
      new URL('./inbox-view.ts', import.meta.url),
      new URL('./inbox-options.ts', import.meta.url),
      new URL('./types.ts', import.meta.url),
    ]
    for (const file of files) {
      const source = readFileSync(file, 'utf8')
      expect(source).not.toMatch(/from ['"](react|@phosphor-icons\/react)['"]/)
    }
  })

  it('clears the kind filter when switching to a category that does not offer it', () => {
    const start = {
      ...initialCollectionViewState(inboxView),
      filters: { kind: 'publication' },
      view: 'court' as const,
    }
    const next = nextCollectionViewState(inboxView, start, {
      type: 'view',
      view: 'tasks',
    })
    expect(next.view).toBe('tasks')
    expect(next.filters.kind).toBeUndefined()
    expect(next.page).toBe(1)

    const kept = nextCollectionViewState(inboxView, start, {
      type: 'view',
      view: null,
    })
    expect(kept.view).toBeNull()
    expect(kept.filters.kind).toBe('publication')
  })

  it('extends column width, category label and texts without mutating inboxView', () => {
    const extended = extendCollectionView(inboxView, {
      change: {
        columns: { entry: { size: 520 } },
        labels: { views: { court: 'Tribunais' } },
        texts: {
          categories: { court: 'Tribunais' },
          markError: 'Falha ao atualizar leitura.',
          title: 'Caixa de entrada',
        },
      },
    })

    const extendedEntry = extended.columns.find((col) => col.id === 'entry')
    const baseEntry = inboxView.columns.find((col) => col.id === 'entry')
    expect(Number(extendedEntry?.size)).toBe(520)
    expect(baseEntry?.size).toBe(420)

    expect(String(extended.labels.views.court)).toBe('Tribunais')
    expect(inboxView.labels.views.court).toBe('Jurídico')

    expect(String(extended.texts.categories.court)).toBe('Tribunais')
    expect(inboxView.texts.categories.court).toBe('Jurídico')
    expect(String(extended.texts.markError)).toBe('Falha ao atualizar leitura.')
    expect(inboxView.texts.markError).toBe(
      'Não foi possível marcar a entrada. Tente de novo.',
    )
    expect(String(extended.texts.title)).toBe('Caixa de entrada')
    expect(inboxView.texts.title).toBe('Inbox')
  })
})
