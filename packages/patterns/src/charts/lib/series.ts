import { chartColor } from './chart-theme'

/** One series of a chart, read from the rows by an accessor. */
export interface ChartSeries<TDatum> {
  /** Stable key of the series. */
  id: string
  /** Name of the series in the tooltip. */
  label: string
  /** Reads the value of a row; a row without one leaves a gap. */
  value: (datum: TDatum) => number | null | undefined
  /** CSS color. Defaults to the `--chart-1` to `--chart-5` tokens by position. */
  color?: string
}

export type SeriesMark = 'area' | 'bar' | 'line'

export interface MarkedSeries<TDatum> extends ChartSeries<TDatum> {
  dashed?: boolean
  mark: SeriesMark
}

export interface SeriesRow<TDatum> {
  color: string
  datum: TDatum
  end: number | null
  index: number
  key: string
  series: MarkedSeries<TDatum>
  start: number | null
  value: number | null
}

export interface SeriesRowOptions {
  /** Where unstacked areas start: at zero or at the smallest value drawn. */
  baseline: 'data' | 'zero'
  /** Piles the areas and the bars of each row; lines stay on their own value. */
  stacked: boolean
}

const finite = (value: number | null | undefined): number | null =>
  typeof value === 'number' && Number.isFinite(value) ? value : null

/** One row per series and datum, with the edges the marks draw. */
export function toSeriesRows<TDatum>(
  data: readonly TDatum[],
  series: readonly MarkedSeries<TDatum>[],
  { baseline, stacked }: SeriesRowOptions,
): SeriesRow<TDatum>[] {
  const values = series.map((item) =>
    data.map((datum) => finite(item.value(datum))),
  )
  const drawn = values.flat().filter((value) => value !== null)
  const base =
    baseline === 'data' && !stacked && drawn.length > 0
      ? drawn.reduce((low, value) => Math.min(low, value))
      : 0
  const above = data.map(() => 0)
  const below = data.map(() => 0)

  return series.flatMap((item, position) =>
    data.map((datum, index) => {
      const value = values[position]?.[index] ?? null
      const pile = value !== null && value < 0 ? below : above
      const start = stacked && item.mark !== 'line' ? (pile[index] ?? 0) : base
      const end =
        value === null || item.mark === 'line' || !stacked
          ? value
          : start + value
      if (stacked && item.mark !== 'line' && end !== null) pile[index] = end
      return {
        color: item.color ?? chartColor(position),
        datum,
        end,
        index,
        key: `${item.id}:${index}`,
        series: item,
        start: value === null ? null : start,
        value,
      }
    }),
  )
}
