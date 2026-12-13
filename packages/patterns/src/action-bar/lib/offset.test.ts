import { describe, expect, test } from 'bun:test'
import {
  clampOffset,
  isRestingOffset,
  parseOffset,
  restingBox,
  serializeOffset,
} from './offset'

const viewport = { height: 600, width: 800 }
const box = { bottom: 580, left: 300, right: 500, top: 540 }

describe('clampOffset', () => {
  test('keeps an offset that leaves the bar inside the viewport', () => {
    expect(clampOffset({ x: -120, y: -200 }, box, viewport)).toEqual({
      x: -120,
      y: -200,
    })
  })

  test('stops the bar at every edge of the viewport', () => {
    expect(clampOffset({ x: -900, y: -900 }, box, viewport)).toEqual({
      x: -300,
      y: -540,
    })
    expect(clampOffset({ x: 900, y: 900 }, box, viewport)).toEqual({
      x: 300,
      y: 20,
    })
  })

  test('keeps the start edge visible when the bar is wider than the viewport', () => {
    const wide = { bottom: 580, left: 100, right: 1000, top: 540 }
    expect(clampOffset({ x: 50, y: 0 }, wide, viewport).x).toBe(-100)
  })
})

describe('restingBox', () => {
  test('removes the current offset from the rendered rect', () => {
    expect(
      restingBox(
        { bottom: 380, left: 250, right: 450, top: 340 },
        {
          x: -50,
          y: -200,
        },
      ),
    ).toEqual(box)
  })
})

describe('isRestingOffset', () => {
  test('is true only at the origin', () => {
    expect(isRestingOffset({ x: 0, y: 0 })).toBe(true)
    expect(isRestingOffset({ x: 0, y: 1 })).toBe(false)
  })
})

describe('parseOffset', () => {
  test('reads a saved offset', () => {
    expect(parseOffset('{"x":-40,"y":-120}')).toEqual({ x: -40, y: -120 })
  })

  test.each([
    null,
    '',
    'not json',
    'null',
    '[1,2]',
    '{"x":"1","y":2}',
    '{"x":1}',
  ])('ignores %p', (raw) => {
    expect(parseOffset(raw)).toBeNull()
  })
})

describe('serializeOffset', () => {
  test('rounds to whole pixels', () => {
    expect(serializeOffset({ x: 10.6, y: -3.2 })).toBe('{"x":11,"y":-3}')
  })
})
