import { expect, test } from 'bun:test'
import { orderByGroup } from './order-by-group'

test('follows the option order, then unknown groups, then rows without one, and keeps the order inside a group', () => {
  const rows = [
    { group: null, id: 'none' },
    { group: 'emea', id: 'a' },
    { group: 'other', id: 'unknown' },
    { group: 'na', id: 'b' },
    { group: 'emea', id: 'c' },
  ]
  const ordered = orderByGroup(rows, ['na', 'emea'], (row) => row.group)
  expect(ordered.map(({ id }) => id)).toEqual([
    'b',
    'a',
    'c',
    'unknown',
    'none',
  ])
  expect(rows[0]?.id).toBe('none')
})
