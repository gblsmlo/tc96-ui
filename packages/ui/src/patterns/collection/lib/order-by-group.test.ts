import { describe, expect, test } from 'bun:test'
import { orderByGroup } from './order-by-group'

const rows = [
  { id: 'a', stage: 'won' },
  { id: 'b', stage: null },
  { id: 'c', stage: 'new' },
  { id: 'd', stage: 'unknown' },
  { id: 'e', stage: 'new' },
]

describe('orderByGroup', () => {
  test('orders rows by the option order, unknown values then empty last', () => {
    const ordered = orderByGroup(rows, 'stage', ['new', 'won'])
    expect(ordered.map(({ id }) => id)).toEqual(['c', 'e', 'a', 'd', 'b'])
  })

  test('keeps the input order inside a group', () => {
    const ordered = orderByGroup(rows, 'stage', ['won', 'new'])
    expect(ordered.map(({ id }) => id)).toEqual(['a', 'c', 'e', 'd', 'b'])
  })

  test('returns a copy in the same order when nothing groups', () => {
    expect(orderByGroup(rows, undefined, ['new'])).toEqual(rows)
    expect(orderByGroup(rows, 'stage', undefined)).not.toBe(rows)
  })
})
