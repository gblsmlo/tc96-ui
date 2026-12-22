import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { documents2Definition } from './documents-2-definition'

describe('documents2Definition', () => {
  it('stays React-free across its module graph', () => {
    for (const name of [
      'documents-2-definition.ts',
      '../shared/documents-definition.ts',
      '../shared/documents-options.ts',
      '../shared/types.ts',
    ]) {
      const source = readFileSync(new URL(`./${name}`, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary type and creation date labels it cannot import', () => {
    const { columns, filters, groupings } = documents2Definition.labels
    expect<string[]>([
      columns.type,
      filters.type,
      groupings.type,
      columns.createdAt,
    ]).toEqual([
      propertyLabels.type,
      propertyLabels.type,
      propertyLabels.type,
      propertyLabels.createdAt,
    ])
  })

  it('draws only the gallery, newest first, with every column', () => {
    expect(Object.keys(documents2Definition.layouts)).toEqual(['gallery'])
    const state = initialCollectionState(documents2Definition)
    expect(state.layout).toBe('gallery')
    expect(state.sort).toEqual({ direction: 'desc', id: 'newest' })
    expect(state.visibleColumns).toEqual(
      documents2Definition.columns.map((column) => column.id),
    )
  })
})
