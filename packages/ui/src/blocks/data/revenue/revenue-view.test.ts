import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import { initialCollectionViewState } from '@tc96/ui/patterns/collection-view/core'
import { revenueRegionsView } from './revenue-regions-view'
import { revenueRenewalsView } from './revenue-renewals-view'

describe('revenue views', () => {
  it('stay React-free across their module graph', () => {
    for (const file of [
      './revenue-regions-view.ts',
      './revenue-renewals-view.ts',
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
    expect<string>(revenueRegionsView.labels.columns.owner).toBe(
      propertyLabels.owner,
    )
    expect<string>(revenueRenewalsView.labels.columns.stage).toBe(
      propertyLabels.stage,
    )
    expect<string>(revenueRenewalsView.texts.fields.owner).toBe(
      propertyLabels.owner,
    )
    expect<string>(revenueRenewalsView.texts.fields.stage).toBe(
      propertyLabels.stage,
    )
  })

  it('start the regions on the table grouped by region at the medium density', () => {
    const state = initialCollectionViewState(revenueRegionsView)
    expect(state.layout).toBe('datatable')
    expect(state.groupBy).toBe('region')
    expect(state.density).toBe('medium')
    expect(state.sort).toBeNull()
  })

  it('start the renewals unsorted with every column', () => {
    const state = initialCollectionViewState(revenueRenewalsView)
    expect(state.sort).toBeNull()
    expect(state.groupBy).toBeNull()
    expect(state.visibleColumns).toEqual(
      revenueRenewalsView.columns.map((column) => column.id),
    )
  })
})
