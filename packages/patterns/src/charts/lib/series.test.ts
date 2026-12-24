import { describe, expect, test } from 'bun:test'
import { type MarkedSeries, toSeriesRows } from './series'

interface Month {
  online?: number | null
  plan?: number
  store: number
}

const online: MarkedSeries<Month> = {
  id: 'online',
  label: 'Online',
  mark: 'area',
  value: (month) => month.online,
}
const store: MarkedSeries<Month> = {
  id: 'store',
  label: 'Store',
  mark: 'area',
  value: (month) => month.store,
}
const plan: MarkedSeries<Month> = {
  id: 'plan',
  label: 'Plan',
  mark: 'line',
  value: (month) => month.plan,
}
const zero = { baseline: 'zero', stacked: false } as const
const stacked = { baseline: 'zero', stacked: true } as const
const edges = (rows: readonly { end: number | null; start: number | null }[]) =>
  rows.map(({ end, start }) => [start, end])

describe('toSeriesRows', () => {
  test('keeps the row the consumer passed', () => {
    const month = { store: 4 }
    expect(toSeriesRows([month], [store], zero)[0]?.datum).toBe(month)
  })

  test('starts every unstacked series at zero', () => {
    expect(
      edges(toSeriesRows([{ online: 3, store: 4 }], [online, store], zero)),
    ).toEqual([
      [0, 3],
      [0, 4],
    ])
  })

  test('starts at the smallest value with the data baseline', () => {
    expect(
      edges(
        toSeriesRows([{ store: 12 }, { store: 10 }], [store], {
          baseline: 'data',
          stacked: false,
        }),
      ),
    ).toEqual([
      [10, 12],
      [10, 10],
    ])
  })

  test('piles each series on the one before and keeps its own value', () => {
    const rows = toSeriesRows(
      [{ online: 3, store: 4 }],
      [online, store],
      stacked,
    )
    expect(edges(rows)).toEqual([
      [0, 3],
      [3, 7],
    ])
    expect(rows.map((row) => row.value)).toEqual([3, 4])
  })

  test('piles negative values below zero', () => {
    expect(
      edges(toSeriesRows([{ online: -3, store: 4 }], [online, store], stacked)),
    ).toEqual([
      [0, -3],
      [0, 4],
    ])
  })

  test('leaves lines out of the pile', () => {
    expect(
      edges(
        toSeriesRows(
          [{ online: 3, plan: 9, store: 4 }],
          [online, plan, store],
          stacked,
        ),
      ),
    ).toEqual([
      [0, 3],
      [0, 9],
      [3, 7],
    ])
  })

  test('leaves a gap for a missing or invalid value', () => {
    const rows = toSeriesRows(
      [{ online: null, store: 4 }, { store: Number.NaN }],
      [online, store],
      stacked,
    )
    expect(edges(rows)).toEqual([
      [null, null],
      [null, null],
      [0, 4],
      [null, null],
    ])
  })

  test('gives each series the token of its position unless it has a color', () => {
    const rows = toSeriesRows(
      [{ online: 1, store: 1 }],
      [online, { ...store, color: 'red' }],
      zero,
    )
    expect(rows.map((row) => row.color)).toEqual(['var(--chart-1)', 'red'])
  })
})
