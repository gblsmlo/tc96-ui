import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import {
  enVocabularyLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { marketingDefinition } from './marketing-definition'

describe('marketingDefinition', () => {
  it('stays React-free across its module graph', () => {
    for (const file of [
      './marketing-definition.ts',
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
    expect(marketingDefinition.labels.columns.status).toBe(
      propertyLabels.status,
    )
    expect(marketingDefinition.labels.filters.status).toBe(
      propertyLabels.status,
    )
    expect<string>(marketingDefinition.texts.channels.display).toBe(
      enVocabularyLabels.viewSettings.display,
    )
  })

  it('starts on the table at the medium density, unsorted, 10 rows per page, with every column', () => {
    const state = initialCollectionState(marketingDefinition)
    expect(state.layout).toBe('datatable')
    expect(state.density).toBe('medium')
    expect(state.sort).toBeNull()
    expect(state.pageSize).toBe(10)
    expect(state.visibleColumns).toEqual(
      marketingDefinition.columns.map((column) => column.id),
    )
  })

  it('lets every column but the campaign be hidden', () => {
    expect(
      marketingDefinition.columns
        .filter((column) => !('hideable' in column && column.hideable))
        .map((column) => column.id),
    ).toEqual(['campaign'])
  })
})
