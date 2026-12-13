import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { inventoryDefinition } from './inventory-definition'

describe('inventoryDefinition', () => {
  it('stays React-free across its module graph', () => {
    for (const file of [
      './inventory-definition.ts',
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
      inventoryDefinition.labels.columns.status,
    )
    expect(propertyLabels.status).toBe(
      inventoryDefinition.labels.filters.status,
    )
    expect(propertyLabels.category).toBe(
      inventoryDefinition.labels.columns.category,
    )
    const { active, draft } = inventoryDefinition.labels.options.status
    expect<string[]>([active, draft]).toEqual([
      stateLabels.active,
      stateLabels.draft,
    ])
  })

  it('starts on the table at the medium density with every column', () => {
    const state = initialCollectionState(inventoryDefinition)
    expect(state.layout).toBe('datatable')
    expect(state.density).toBe('medium')
    expect(state.visibleColumns).toEqual(
      inventoryDefinition.columns.map((column) => column.id),
    )
  })
})
