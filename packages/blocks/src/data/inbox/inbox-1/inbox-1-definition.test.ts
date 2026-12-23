import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import {
  extendCollection,
  initialCollectionState,
  nextCollectionState,
} from '@tc96/patterns/collection/core'
import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { inbox1Definition } from './inbox-1-definition'

describe('inbox1Definition', () => {
  it('stays React-free across its module graph', () => {
    const files = [
      new URL('./inbox-1-definition.ts', import.meta.url),
      new URL('./inbox-options.ts', import.meta.url),
      new URL('./types.ts', import.meta.url),
    ]
    for (const file of files) {
      const source = readFileSync(file, 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary due labels it cannot import', () => {
    expect<string>(inbox1Definition.labels.columns.due).toBe(
      propertyLabels.dueDate,
    )
    expect<string>(inbox1Definition.texts.noDue).toBe(
      emptyValueLabels.display(propertyLabels.dueDate),
    )
  })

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
