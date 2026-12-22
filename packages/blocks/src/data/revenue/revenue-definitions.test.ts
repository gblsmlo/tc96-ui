import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { revenue2Definition } from './revenue-2/revenue-2-definition'
import { revenue1Definition } from './revenue-1/revenue-1-definition'

describe('revenue definitions', () => {
  it('stay React-free across their module graph', () => {
    for (const file of [
      './revenue-1/revenue-1-definition.ts',
      './revenue-1/revenue-1-options.ts',
      './revenue-1/types.ts',
      './revenue-2/revenue-2-definition.ts',
      './revenue-2/revenue-2-options.ts',
      './revenue-2/types.ts',
      './shared/types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeat the vocabulary property labels they cannot import', () => {
    expect<string>(revenue2Definition.labels.columns.owner).toBe(
      propertyLabels.owner,
    )
    expect<string>(revenue1Definition.labels.columns.stage).toBe(
      propertyLabels.stage,
    )
    expect<string>(revenue1Definition.texts.fields.owner).toBe(
      propertyLabels.owner,
    )
    expect<string>(revenue1Definition.texts.fields.stage).toBe(
      propertyLabels.stage,
    )
    const renewals = revenue1Definition.labels
    expect<string[]>([
      revenue2Definition.labels.columns.account,
      renewals.columns.account,
      renewals.sorts.account,
      renewals.sorts.stage,
      revenue1Definition.texts.fields.account,
    ]).toEqual([
      propertyLabels.account,
      propertyLabels.account,
      propertyLabels.account,
      propertyLabels.stage,
      propertyLabels.account,
    ])
  })

  it('start the regions on the table grouped by region at the medium density', () => {
    const state = initialCollectionState(revenue2Definition)
    expect(state.layout).toBe('datatable')
    expect(state.groupBy).toBe('region')
    expect(state.density).toBe('medium')
    expect(state.sort).toBeNull()
  })

  it('start the renewals unsorted with every column', () => {
    const state = initialCollectionState(revenue1Definition)
    expect(state.sort).toBeNull()
    expect(state.groupBy).toBeNull()
    expect(state.visibleColumns).toEqual(
      revenue1Definition.columns.map((column) => column.id),
    )
  })
})
