import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { revenueRegionsDefinition } from './revenue-regions-definition'
import { revenueRenewalsDefinition } from './revenue-renewals-definition'

describe('revenue views', () => {
  it('stay React-free across their module graph', () => {
    for (const file of [
      './revenue-regions-definition.ts',
      './revenue-renewals-definition.ts',
      './revenue-regions-options.ts',
      './revenue-renewals-options.ts',
      './revenue-views.ts',
      './types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/,
      )
    }
  })

  it('repeat the vocabulary property labels they cannot import', () => {
    expect<string>(revenueRegionsDefinition.labels.columns.owner).toBe(
      propertyLabels.owner,
    )
    expect<string>(revenueRenewalsDefinition.labels.columns.stage).toBe(
      propertyLabels.stage,
    )
    expect<string>(revenueRenewalsDefinition.texts.fields.owner).toBe(
      propertyLabels.owner,
    )
    expect<string>(revenueRenewalsDefinition.texts.fields.stage).toBe(
      propertyLabels.stage,
    )
    const renewals = revenueRenewalsDefinition.labels
    expect<string[]>([
      revenueRegionsDefinition.labels.columns.account,
      renewals.columns.account,
      renewals.sorts.account,
      renewals.sorts.stage,
      revenueRenewalsDefinition.texts.fields.account,
    ]).toEqual([
      propertyLabels.account,
      propertyLabels.account,
      propertyLabels.account,
      propertyLabels.stage,
      propertyLabels.account,
    ])
  })

  it('start the regions on the table grouped by region at the medium density', () => {
    const state = initialCollectionState(revenueRegionsDefinition)
    expect(state.layout).toBe('datatable')
    expect(state.groupBy).toBe('region')
    expect(state.density).toBe('medium')
    expect(state.sort).toBeNull()
  })

  it('start the renewals unsorted with every column', () => {
    const state = initialCollectionState(revenueRenewalsDefinition)
    expect(state.sort).toBeNull()
    expect(state.groupBy).toBeNull()
    expect(state.visibleColumns).toEqual(
      revenueRenewalsDefinition.columns.map((column) => column.id),
    )
  })
})
