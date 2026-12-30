import { describe, expect, it } from 'bun:test'
import {
  extendCollection,
  initialCollectionState,
  nextCollectionState,
} from '@tc96/patterns/collection/core'
import { inbox1Definition } from './inbox-1-definition'

describe('inbox1Definition', () => {
  it('clears the kind filter when switching to a category that does not offer it', () => {
    const start = {
      ...initialCollectionState(inbox1Definition),
      filters: { kind: 'publication' },
      view: 'court' as const,
    }
    const next = nextCollectionState(inbox1Definition, start, {
      type: 'view',
      view: 'tasks',
    })
    expect(next.view).toBe('tasks')
    expect(next.filters.kind).toBeUndefined()
    expect(next.page).toBe(1)

    const kept = nextCollectionState(inbox1Definition, start, {
      type: 'view',
      view: null,
    })
    expect(kept.view).toBeNull()
    expect(kept.filters.kind).toBe('publication')
  })

  it('extends column width, category label and texts without mutating inbox1Definition', () => {
    const extended = extendCollection(inbox1Definition, {
      change: {
        columns: { entry: { size: 520 } },
        labels: { views: { court: 'Tribunais' } },
        texts: {
          markError: 'Falha ao atualizar leitura.',
          title: 'Caixa de entrada',
        },
      },
    })

    const extendedEntry = extended.columns.find((col) => col.id === 'entry')
    const baseEntry = inbox1Definition.columns.find((col) => col.id === 'entry')
    expect(Number(extendedEntry?.size)).toBe(520)
    expect(baseEntry?.size).toBe(420)

    expect(String(extended.labels.views.court)).toBe('Tribunais')
    expect(inbox1Definition.labels.views.court).toBe('Legal')

    expect(String(extended.texts.markError)).toBe('Falha ao atualizar leitura.')
    expect(inbox1Definition.texts.markError).toBe(
      'Could not mark the item. Try again.',
    )
    expect(String(extended.texts.title)).toBe('Caixa de entrada')
    expect(inbox1Definition.texts.title).toBe('Inbox')
  })
})
