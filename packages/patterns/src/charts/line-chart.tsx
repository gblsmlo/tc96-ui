import { useMemo } from 'react'
import type { ChartSeries } from './lib/series'
import { SeriesChart, type SeriesChartProps } from './series-chart'

/** One line of a `LineChart`. */
export interface LineChartSeries<TDatum> extends ChartSeries<TDatum> {
  /** Draws the line dashed, for a plan or a forecast. */
  dashed?: boolean
}

/** Props of `LineChart`. */
export interface LineChartProps<TDatum> extends SeriesChartProps<TDatum> {
  /** Lines of the chart, in legend order. */
  series: readonly LineChartSeries<TDatum>[]
}

/** Lines over a category axis, to read how values change; the value axis fits the data. */
export function LineChart<TDatum>({
  series,
  ...props
}: Readonly<LineChartProps<TDatum>>) {
  const marked = useMemo(
    () => series.map((item) => ({ ...item, mark: 'line' as const })),
    [series],
  )
  return <SeriesChart series={marked} slot="line-chart" {...props} />
}
