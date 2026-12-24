import { useMemo } from 'react'
import type { ChartSeries } from './lib/series'
import { SeriesChart, type SeriesChartProps } from './series-chart'

/** Props of `AreaChart`. */
export interface AreaChartProps<TDatum> extends SeriesChartProps<TDatum> {
  /**
   * Where the areas start: at zero, or at the smallest value, to show the
   * change of a number the screen already writes. Stacked areas always start
   * at zero. Defaults to `zero`.
   */
  baseline?: 'data' | 'zero'
  /** Areas of the chart, in legend order. */
  series: readonly ChartSeries<TDatum>[]
  /** Piles the areas, to read the total and its parts. Defaults to `false`. */
  stacked?: boolean
}

/** Filled areas over a category axis, to read volume over time. */
export function AreaChart<TDatum>({
  baseline = 'zero',
  series,
  stacked = false,
  ...props
}: Readonly<AreaChartProps<TDatum>>) {
  const marked = useMemo(
    () => series.map((item) => ({ ...item, mark: 'area' as const })),
    [series],
  )
  return (
    <SeriesChart
      areaFill={stacked ? 'solid' : 'gradient'}
      baseline={stacked ? 'zero' : baseline}
      series={marked}
      slot="area-chart"
      stacked={stacked}
      {...props}
    />
  )
}
