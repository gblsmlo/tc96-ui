import { expect, test } from 'bun:test'
import { keyedSize, movedSize } from './size'

const bounds = { max: 480, min: 240 }

test('the edge follows the pointer on both sides', () => {
  expect(movedSize(320, 40, 'left', bounds)).toBe(360)
  expect(movedSize(320, 40, 'right', bounds)).toBe(280)
})

test('the width stays between the smallest and the largest', () => {
  expect(movedSize(320, -500, 'left', bounds)).toBe(240)
  expect(movedSize(320, 500, 'left', bounds)).toBe(480)
})

test('the arrows move the edge and Home and End reach the limits', () => {
  expect(keyedSize(320, 'ArrowRight', 'left', bounds)).toBe(336)
  expect(keyedSize(320, 'ArrowRight', 'right', bounds)).toBe(304)
  expect(keyedSize(320, 'Home', 'right', bounds)).toBe(240)
  expect(keyedSize(320, 'End', 'right', bounds)).toBe(480)
  expect(keyedSize(320, 'Enter', 'right', bounds)).toBeUndefined()
})
