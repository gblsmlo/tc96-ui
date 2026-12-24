import { describe, expect, test } from 'bun:test'
import { createChartScene } from '@tanstack/charts'
import {
  type CartesianOptions,
  cartesianDefinition,
} from './cartesian-definition'

interface Day {
  label: string
  made: number | null
  sold: number
}

const days: Day[] = [
  { label: 'T', made: 3, sold: 2 },
  { label: 'W', made: null, sold: 4 },
  { label: 'T', made: 5, sold: 1 },
]

const options: CartesianOptions<Day> = {
  areaFill: 'solid',
  baseline: 'zero',
  data: days,
  formatAxisValue: String,
  formatTooltip: undefined,
  formatValue: String,
  isProjected: undefined,
  series: [
    { id: 'made', label: 'Made', mark: 'bar', value: (day) => day.made },
    { id: 'sold', label: 'Sold', mark: 'bar', value: (day) => day.sold },
  ],
  showValueAxis: true,
  stacked: false,
  x: (day) => day.label,
}

const pointsOf = (changes: Partial<CartesianOptions<Day>> = {}) =>
  createChartScene(cartesianDefinition({ ...options, ...changes }), {
    height: 240,
    width: 480,
  }).points

const columnsOf = (changes?: Partial<CartesianOptions<Day>>) =>
  new Set(pointsOf(changes).map((point) => point.x)).size

describe('cartesianDefinition', () => {
  test('keeps two rows with the same label apart', () => {
    expect(pointsOf().map((point) => point.xValue)).toContain(0)
    expect(pointsOf().map((point) => point.xValue)).toContain(2)
  })

  test('puts the bars of a row side by side, or in one column when stacked', () => {
    expect(columnsOf()).toBe(5)
    expect(columnsOf({ stacked: true })).toBe(3)
  })

  test('draws no point for a missing value', () => {
    expect(pointsOf()).toHaveLength(5)
  })

  test('draws each projected row once', () => {
    const points = pointsOf({ isProjected: (day) => day.sold === 1 })
    expect(points).toHaveLength(5)
    expect(
      points.filter((point) => point.markId === 'projected-bars'),
    ).toHaveLength(2)
  })

  test('gives an area one point per row, on its line', () => {
    const points = pointsOf({
      series: [
        { id: 'sold', label: 'Sold', mark: 'area', value: (day) => day.sold },
      ],
    })
    expect(points.map((point) => point.markId)).toEqual([
      'line-sold',
      'line-sold',
      'line-sold',
    ])
  })

  test('fills the height from the smallest value when it starts at the data', () => {
    const steady = [90, 100, 95].map((sold) => ({
      label: '',
      made: null,
      sold,
    }))
    const heightOf = (
      baseline: 'data' | 'zero',
      mark: 'area' | 'line' = 'area',
    ) => {
      const drawn = pointsOf({
        baseline,
        data: steady,
        series: [{ id: 'sold', label: 'Sold', mark, value: (day) => day.sold }],
      }).map((point) => point.y)
      return Math.max(...drawn) - Math.min(...drawn)
    }
    expect(heightOf('data')).toBeGreaterThan(150)
    expect(heightOf('zero')).toBeLessThan(50)
    expect(heightOf('zero', 'line')).toBeLessThan(50)
  })

  test('leaves a gap between the bars of a row', () => {
    const { nodes } = createChartScene(cartesianDefinition(options), {
      height: 240,
      width: 480,
    })
    const bars: { width: number; x: number }[] = []
    const collect = (value: unknown): void => {
      if (Array.isArray(value)) return value.forEach(collect)
      if (value === null || typeof value !== 'object') return
      if ('kind' in value && value.kind === 'rect' && 'width' in value)
        bars.push(value as unknown as { width: number; x: number })
      if ('children' in value) collect(value.children)
    }
    collect(nodes)
    const [first, second] = [...bars].sort((a, b) => a.x - b.x)
    expect((second?.x ?? 0) - (first?.x ?? 0)).toBeGreaterThan(
      (first?.width ?? 0) + 2,
    )
  })
})
