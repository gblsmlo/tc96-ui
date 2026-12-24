import { useMemo } from 'react'
import type { ChartSeries } from './lib/series'
import { SeriesChart, type SeriesChartProps } from './series-chart'

/** Props of `BarChart`. */
export interface BarChartProps<TDatum> extends SeriesChartProps<TDatum> {
  /** Marks the rows drawn faded with a dashed outline, for a value not yet real. */
  isProjected?: (datum: TDatum) => boolean
  /** Bars of each row, in legend order. */
  series: readonly ChartSeries<TDatum>[]
  /** Piles the bars of a row, to read the total and its parts. Defaults to `false`. */
  stacked?: boolean
}

/** Vertical bars from zero, side by side or stacked, to compare periods or categories. */
export function BarChart<TDatum>({
  series,
  ...props
}: Readonly<BarChartProps<TDatum>>) {
  const marked = useMemo(
    () => series.map((item) => ({ ...item, mark: 'bar' as const })),
    [series],
  )
  return <SeriesChart series={marked} slot="bar-chart" {...props} />
}
