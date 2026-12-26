import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels, stateLabels } from '@tc96/primitives/lib/vocabulary'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { defaultDataPriorityLabels } from '../shared/properties/data-priority'
import { support1Definition } from './support-1/support-1-definition'
import { support2Definition } from './support-2/support-2-definition'
import { supportRuleRowsOf } from './support-2/support-2-options'
import type { SupportRule } from './support-2/types'

const widen = (value: unknown): unknown => value

describe('support definitions', () => {
  it('stay React-free across their module graph', () => {
    for (const file of [
      './support-1/support-1-definition.ts',
      './support-1/support-1-options.ts',
      './support-1/types.ts',
      './support-2/support-2-definition.ts',
      './support-2/support-2-options.ts',
      './support-2/types.ts',
    ]) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(
        /^import (?!type )[^;]*from ['"](react|@phosphor-icons\/react|@tc96\/ui\/lib\/vocabulary)['"]/m,
      )
    }
  })

  it('repeat the vocabulary property labels they cannot import', () => {
    const { columns, filters } = support1Definition.labels
    expect(widen([columns.priority, columns.status, filters.status])).toEqual([
      propertyLabels.priority,
      propertyLabels.status,
      propertyLabels.status,
    ])
    expect(widen(support1Definition.labels.options.status)).toMatchObject({
      open: stateLabels.open,
      pending: stateLabels.pending,
    })
    expect(defaultDataPriorityLabels).toMatchObject(
      support1Definition.texts.priorities,
    )
  })

  it('open the tickets on the table at the medium density, twenty per page, with every column and no sort', () => {
    const state = initialCollectionState(support1Definition)
    expect(state.layout).toBe('datatable')
    expect(state.density).toBe('medium')
    expect(state.sort).toBeNull()
    expect(state.pageSize).toBe(20)
    expect(state.visibleColumns).toEqual(
      support1Definition.columns.map((column) => column.id),
    )
  })

  it('declare the reorder on the rules table only', () => {
    expect(support2Definition.reorder).toBe(true)
    expect(Object.keys(support2Definition.layouts)).toEqual(['datatable'])
    expect('reorder' in support1Definition).toBe(false)
  })
})

describe('supportRuleRowsOf', () => {
  it('numbers the rules in the given order from 1, or after the earlier pages', () => {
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
    expect(supportRuleRowsOf([rule('c')], 20)[0]?.position).toBe(21)
  })
})
