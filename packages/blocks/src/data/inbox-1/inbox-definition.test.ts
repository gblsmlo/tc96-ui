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
import { inboxDefinition } from './inbox-definition'

describe('inboxDefinition', () => {
  it('stays React-free across its module graph', () => {
    const files = [
      new URL('./inbox-definition.ts', import.meta.url),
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
    expect<string>(inboxDefinition.labels.columns.due).toBe(propertyLabels.due)
    expect<string>(inboxDefinition.texts.noDue).toBe(
      emptyValueLabels.display(propertyLabels.due),
    )
  })

  it('clears the kind filter when switching to a category that does not offer it', () => {
    const start = {
      ...initialCollectionState(inboxDefinition),
      filters: { kind: 'publication' },
      view: 'court' as const,
    }
    const next = nextCollectionState(inboxDefinition, start, {
      type: 'view',
      view: 'tasks',
    })
    expect(next.view).toBe('tasks')
    expect(next.filters.kind).toBeUndefined()
    expect(next.page).toBe(1)

    const kept = nextCollectionState(inboxDefinition, start, {
      type: 'view',
      view: null,
    })
    expect(kept.view).toBeNull()
    expect(kept.filters.kind).toBe('publication')
  })

  it('extends column width, category label and texts without mutating inboxDefinition', () => {
    const extended = extendCollection(inboxDefinition, {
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
    const baseEntry = inboxDefinition.columns.find((col) => col.id === 'entry')
    expect(Number(extendedEntry?.size)).toBe(520)
    expect(baseEntry?.size).toBe(420)

    expect(String(extended.labels.views.court)).toBe('Tribunais')
    expect(inboxDefinition.labels.views.court).toBe('Jurídico')

    expect(String(extended.texts.markError)).toBe('Falha ao atualizar leitura.')
    expect(inboxDefinition.texts.markError).toBe(
      'Não foi possível marcar a entrada. Tente de novo.',
    )
    expect(String(extended.texts.title)).toBe('Caixa de entrada')
    expect(inboxDefinition.texts.title).toBe('Inbox')
  })
})
