import { describe, expect, it } from 'bun:test'
import { supportRuleRowsOf } from './support-2/support-2-options'
import type { SupportRule } from './support-2/types'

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
