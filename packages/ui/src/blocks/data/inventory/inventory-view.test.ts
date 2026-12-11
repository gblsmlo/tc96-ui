import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import { initialCollectionViewState } from '@tc96/ui/patterns/collection-view/core'
import { inventoryView } from './inventory-view'

describe('inventoryView', () => {
  it('stays React-free across its module graph', () => {
    for (const file of [
      './inventory-view.ts',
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
    expect(inventoryView.labels.columns.status).toBe(propertyLabels.status)
    expect(inventoryView.labels.filters.status).toBe(propertyLabels.status)
  })

  it('starts on the table at the medium density with every column', () => {
    const state = initialCollectionViewState(inventoryView)
    expect(state.layout).toBe('datatable')
    expect(state.density).toBe('medium')
    expect(state.visibleColumns).toEqual(
      inventoryView.columns.map((column) => column.id),
    )
  })
})
