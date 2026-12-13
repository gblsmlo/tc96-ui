import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { supportRuleRowsOf } from './options'
import { supportRulesDefinition } from './support-rules-definition'
import { supportTicketsDefinition } from './support-tickets-definition'
import type { SupportRule } from './types'

const widen = (value: unknown): unknown => value

describe('support definitions', () => {
  it('stay React-free across their module graph', () => {
    for (const file of [
      './support-tickets-definition.ts',
      './support-rules-definition.ts',
      './support-views.ts',
      './options.ts',
      './types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /^import (?!type )[^;]*from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/m,
      )
    }
  })

  it('repeat the vocabulary property labels they cannot import', () => {
    const { columns, filters } = supportTicketsDefinition.labels
    expect(widen([columns.priority, columns.status, filters.status])).toEqual([
      propertyLabels.priority,
      propertyLabels.status,
      propertyLabels.status,
    ])
    expect(widen(supportTicketsDefinition.labels.options.status.pending)).toBe(
      stateLabels.pending,
    )
  })

  it('open the tickets on the table at the medium density, ten per page, with every column and no sort', () => {
    const state = initialCollectionState(supportTicketsDefinition)
    expect(state.layout).toBe('datatable')
    expect(state.density).toBe('medium')
    expect(state.sort).toBeNull()
    expect(state.pageSize).toBe(10)
    expect(state.visibleColumns).toEqual(
      supportTicketsDefinition.columns.map((column) => column.id),
    )
  })

  it('declare the reorder on the rules table only', () => {
    expect(supportRulesDefinition.reorder).toBe(true)
    expect(Object.keys(supportRulesDefinition.layouts)).toEqual(['datatable'])
    expect('reorder' in supportTicketsDefinition).toBe(false)
  })
})

describe('supportRuleRowsOf', () => {
  it('numbers the rules in the given order from 1', () => {
    const rule = (id: string): SupportRule => ({
      condition: '',
      description: '',
      effect: '',
      enabled: true,
      icon: 'tag',
      id,
      matches: 0,
      name: id,
      scope: { label: '' },
    })
    expect(
      supportRuleRowsOf([rule('b'), rule('a')]).map((row) => [
        row.id,
        row.position,
      ]),
    ).toEqual([
      ['b', 1],
      ['a', 2],
    ])
  })
})
