import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { enVocabularyLabels, propertyLabels } from '@tc96/ui/lib/vocabulary'
import { initialCollectionViewState } from '@tc96/ui/patterns/collection-view/core'
import { marketingView } from './marketing-view'

describe('marketingView', () => {
  it('stays React-free across its module graph', () => {
    for (const file of [
      './marketing-view.ts',
      './marketing-options.ts',
      './types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeats the vocabulary labels it cannot import', () => {
    expect(marketingView.labels.columns.status).toBe(propertyLabels.status)
    expect(marketingView.labels.filters.status).toBe(propertyLabels.status)
    expect<string>(marketingView.texts.channels.display).toBe(
      enVocabularyLabels.viewSettings.display,
    )
  })

  it('starts on the table at the medium density, unsorted, 10 rows per page, with every column', () => {
    const state = initialCollectionViewState(marketingView)
    expect(state.layout).toBe('datatable')
    expect(state.density).toBe('medium')
    expect(state.sort).toBeNull()
    expect(state.pageSize).toBe(10)
    expect(state.visibleColumns).toEqual(
      marketingView.columns.map((column) => column.id),
    )
  })

  it('lets every column but the campaign be hidden', () => {
    expect(
      marketingView.columns
        .filter((column) => !('hideable' in column && column.hideable))
        .map((column) => column.id),
    ).toEqual(['campaign'])
  })
})
