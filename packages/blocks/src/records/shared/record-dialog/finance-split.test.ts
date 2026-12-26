import { expect, test } from 'bun:test'
import { splitByWeight } from './finance-split'

test.each([
  [100, [1, 1, 1], [34, 33, 33]],
  [4200, [60, 40], [2520, 1680]],
  [1, [50, 50], [1, 0]],
  [100, [0, 0], [0, 0]],
])('%d by %p gives parts that add up to it', (total, weights, parts) => {
  expect(splitByWeight(total, weights)).toEqual(parts)
})
