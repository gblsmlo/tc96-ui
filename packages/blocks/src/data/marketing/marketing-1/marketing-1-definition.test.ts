import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import {
  enVocabularyLabels,
  propertyLabels,
  stateLabels,
} from '@tc96/primitives/lib/vocabulary'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { marketing1Definition } from './marketing-1-definition'

describe('marketing1Definition', () => {
  it('stays React-free across its module graph', () => {
    for (const file of [
      './marketing-1-definition.ts',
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
    expect(marketing1Definition.labels.columns.status).toBe(
      propertyLabels.status,
    )
    expect(marketing1Definition.labels.filters.status).toBe(
      propertyLabels.status,
    )
    expect<string>(marketing1Definition.labels.options.status.active).toBe(
      stateLabels.active,
    )
    expect<string>(marketing1Definition.texts.channels.display).toBe(
      enVocabularyLabels.viewSettings.display,
    )
  })

  it('starts on the table at the medium density, unsorted, 10 rows per page, with every column', () => {
    const state = initialCollectionState(marketing1Definition)
    expect(state.layout).toBe('datatable')
    expect(state.density).toBe('medium')
    expect(state.sort).toBeNull()
    expect(state.pageSize).toBe(10)
    expect(state.visibleColumns).toEqual(
      marketing1Definition.columns.map((column) => column.id),
    )
  })

  it('lets every column but the campaign be hidden', () => {
    expect(
      marketing1Definition.columns
        .filter((column) => !('hideable' in column && column.hideable))
        .map((column) => column.id),
    ).toEqual(['campaign'])
  })
})
