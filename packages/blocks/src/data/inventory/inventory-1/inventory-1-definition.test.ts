import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { inventory1Definition } from './inventory-1-definition'

describe('inventory1Definition', () => {
  it('stays React-free across its module graph', () => {
    for (const file of [
      './inventory-1-definition.ts',
      './inventory-options.ts',
      './types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary status label it cannot import', () => {
    expect(propertyLabels.status).toBe(
      inventory1Definition.labels.columns.status,
    )
    expect(propertyLabels.status).toBe(
      inventory1Definition.labels.filters.status,
    )
    expect(propertyLabels.category).toBe(
      inventory1Definition.labels.columns.category,
    )
    const { active, draft } = inventory1Definition.labels.options.status
    expect<string[]>([active, draft]).toEqual([
      stateLabels.active,
      stateLabels.draft,
    ])
  })

  it('starts on the table at the medium density with every column', () => {
    const state = initialCollectionState(inventory1Definition)
    expect(state.layout).toBe('datatable')
    expect(state.density).toBe('medium')
    expect(state.visibleColumns).toEqual(
      inventory1Definition.columns.map((column) => column.id),
    )
  })
})
