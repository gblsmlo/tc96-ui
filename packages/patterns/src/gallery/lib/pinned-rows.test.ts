import { describe, expect, test } from 'bun:test'
import { pinnedRows } from './pinned-rows'

const grid = {
  columns: 3,
  gap: 12,
  paddingTop: 8,
  rowHeights: [100, 140, 100, 100],
  viewportHeight: 600,
}

describe('pinnedRows', () => {
  test('a card stops where its row starts, by the height of the rows above', () => {
    expect(pinnedRows({ ...grid, count: 4 })).toEqual({
      coveredHeight: 260,
      tops: [8, 8, 8, 120],
    })
  })

  test('a row that would cover more than half of the viewport scrolls', () => {
    expect(pinnedRows({ ...grid, count: 4, viewportHeight: 400 })).toEqual({
      coveredHeight: 108,
      tops: [8, 8, 8, null],
    })
  })

  test('nothing is fixed when the first row is already too tall', () => {
    expect(pinnedRows({ ...grid, count: 1, viewportHeight: 200 })).toEqual({
      coveredHeight: 0,
      tops: [null],
    })
  })
})
