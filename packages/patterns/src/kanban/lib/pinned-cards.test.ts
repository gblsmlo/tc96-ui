import { describe, expect, test } from 'bun:test'
import { pinnedFirst } from './pinned-cards'

const column = (...cards: string[]) => ({
  cards,
  count: cards.length,
  id: 'todo',
  title: 'To do',
})
const isPinned = (card: string) => card.startsWith('pin')

describe('pinnedFirst', () => {
  test('puts the pinned cards first and keeps both orders', () => {
    const [sorted] = pinnedFirst([column('a', 'pin-1', 'b', 'pin-2')], isPinned)
    expect(sorted?.cards).toEqual(['pin-1', 'pin-2', 'a', 'b'])
  })

  test('returns a column already in order as it is', () => {
    const ordered = column('pin-1', 'a')
    expect(pinnedFirst([ordered], isPinned)[0]).toBe(ordered)
  })

  test('without the function returns the same columns', () => {
    const columns = [column('a', 'pin-1')]
    expect(pinnedFirst(columns, undefined)).toBe(columns)
  })
})
