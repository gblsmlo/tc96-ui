import { useMemo } from 'react'
import { ChartHost, type ChartFrameProps } from './chart-host'
import {
  type CartesianOptions,
  cartesianDefinition,
} from './lib/cartesian-definition'
import type { ChartSeries, MarkedSeries } from './lib/series'

/** Props shared by the charts that draw series over a category axis. */
export interface SeriesChartProps<TDatum> extends ChartFrameProps {
  /** Prepared rows, in axis order. */
  data: readonly TDatum[]
  /** Formats a value in the tooltip, and on the axis without `formatAxisValue`. */
  formatValue: (value: number) => string
  /** Formats the ticks of the value axis. Defaults to `formatValue`. */
  formatAxisValue?: (value: number) => string
  /** Writes the tooltip line of a row and series, in place of the name and value. */
  formatTooltip?: (datum: TDatum, series: ChartSeries<TDatum>) => string
  /** Shows the value axis and its grid. Defaults to `true`. */
  showValueAxis?: boolean
  /** Reads the axis label of a row. Labels may repeat. */
  x: (datum: TDatum) => string
}

interface SeriesChartInternalProps<TDatum> extends SeriesChartProps<TDatum> {
  areaFill?: CartesianOptions<TDatum>['areaFill']
  baseline?: CartesianOptions<TDatum>['baseline']
  isProjected?: (datum: TDatum) => boolean
  series: readonly MarkedSeries<TDatum>[]
  slot: string
  stacked?: boolean
}

export function SeriesChart<TDatum>({
  areaFill = 'solid',
  baseline = 'zero',
  data,
  formatAxisValue,
  formatTooltip,
  formatValue,
  height = 240,
  isProjected,
  series,
  showValueAxis = true,
  stacked = false,
  x,
  ...props
}: Readonly<SeriesChartInternalProps<TDatum>>) {
  const definition = useMemo(
    () =>
      cartesianDefinition({
        areaFill,
        baseline,
        data,
        formatAxisValue: formatAxisValue ?? formatValue,
        formatTooltip,
        formatValue,
        isProjected,
        series,
        showValueAxis,
        stacked,
        x,
      }),
    [
      areaFill,
      baseline,
      data,
      formatAxisValue,
      formatTooltip,
      formatValue,
      isProjected,
      series,
      showValueAxis,
      stacked,
      x,
    ],
  )

  return <ChartHost definition={definition} height={height} {...props} />
}
