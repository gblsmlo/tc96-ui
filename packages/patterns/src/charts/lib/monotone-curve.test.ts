import { describe, expect, test } from 'bun:test'
import { monotoneCurve } from './monotone-curve'

type Point = readonly [number, number]

const numbers = (path: string) =>
  (path.match(/-?\d+(\.\d+)?(e-?\d+)?/g) ?? []).map(Number)

const controlYs = (path: string) =>
  numbers(path).filter((_, index) => index % 2 === 1)

describe('monotoneCurve', () => {
  test('passes through every point', () => {
    const points: Point[] = [
      [0, 10],
      [30, 40],
      [60, 20],
    ]
    const path = monotoneCurve.line(points)
    expect(path.startsWith('M0,10C')).toBe(true)
    expect(path).toContain(',30,40C')
    expect(path.endsWith(',60,20')).toBe(true)
  })

  test('never leaves the range of the data', () => {
    const ys = controlYs(
      monotoneCurve.line([
        [0, 0],
        [10, 0],
        [20, 100],
        [30, 100],
        [40, 5],
      ]),
    )
    expect(Math.min(...ys)).toBeGreaterThanOrEqual(0)
    expect(Math.max(...ys)).toBeLessThanOrEqual(100)
  })

  test('draws a straight line between two points', () => {
    expect(
      monotoneCurve.line([
        [0, 0],
        [30, 60],
      ]),
    ).toBe('M0,0C10,20,20,40,30,60')
  })

  test('draws nothing without points and a dot for a lone one', () => {
    expect(monotoneCurve.line([])).toBe('')
    expect(monotoneCurve.line([[5, 6]])).toBe('M5,6h0')
    expect(monotoneCurve.area([], [])).toBe('')
  })

  test('closes the area back along the bottom edge', () => {
    const path = monotoneCurve.area(
      [
        [0, 0],
        [30, 30],
      ],
      [
        [0, 90],
        [30, 90],
      ],
    )
    expect(path).toBe('M0,0C10,10,20,20,30,30L30,90C20,90,10,90,0,90Z')
  })
})
