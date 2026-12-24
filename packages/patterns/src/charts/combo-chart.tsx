import type { MarkedSeries } from './lib/series'
import { SeriesChart, type SeriesChartProps } from './series-chart'

/** One series of a `ComboChart`. */
export interface ComboChartSeries<TDatum> extends MarkedSeries<TDatum> {
  /** How the series is drawn. */
  mark: 'area' | 'bar' | 'line'
  /** Draws a line dashed, for a plan or a forecast. */
  dashed?: boolean
}

/** Props of `ComboChart`. */
export interface ComboChartProps<TDatum> extends SeriesChartProps<TDatum> {
  /** Marks the rows whose bars are drawn faded with a dashed outline. */
  isProjected?: (datum: TDatum) => boolean
  /** Series of the chart, in legend order. */
  series: readonly ComboChartSeries<TDatum>[]
  /** Piles the areas and the bars; lines keep their own value. Defaults to `false`. */
  stacked?: boolean
}

/** Areas, bars and lines on one value axis, to read a result against its plan. */
export function ComboChart<TDatum>(props: Readonly<ComboChartProps<TDatum>>) {
  return <SeriesChart slot="combo-chart" {...props} />
}
