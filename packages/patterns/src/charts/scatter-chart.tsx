import {
  type ChartKey,
  type ChartPoint,
  colorLegend,
  defineChart,
  dot,
} from '@tanstack/charts'
import { Chart } from '@tanstack/charts/react'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { scaleOrdinal } from '@tanstack/charts/scales/ordinal'
import { tooltip } from '@tanstack/charts/tooltip'
import { useMemo } from 'react'
import { type RadiusRange, sqrtRadiusScale } from './lib/sqrt-radius'

const defaultColors = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
]

const defaultRadiusRange: RadiusRange = [4, 22]

/** Props of `ScatterChart`. */
export interface ScatterChartProps<TDatum> {
  /** Prepared rows, one point each. */
  data: readonly TDatum[]
  /** Stable key of a row, used to track points between renders. */
  getKey: (datum: TDatum) => ChartKey
  /** Reads the x value of a row. */
  x: (datum: TDatum) => number
  /** Reads the y value of a row. */
  y: (datum: TDatum) => number
  /** Reads the value that sets the point area; area, not radius, grows with it. */
  size: (datum: TDatum) => number
  /** Reads the color category of a row; each category takes one entry of `colors`. */
  color: (datum: TDatum) => string
  /** Accessible name of the chart. */
  ariaLabel: string
  /** Accessible description of the chart. */
  ariaDescription?: string
  /** Title of the x axis. */
  xLabel?: string
  /** Title of the y axis. */
  yLabel?: string
  /** Title of the color legend. */
  colorLabel?: string
  /** Colors assigned to the categories. Defaults to the `--chart-1` to `--chart-5` tokens. */
  colors?: readonly string[]
  /** Radius of the smallest and the largest `size`, in pixels. Defaults to `[4, 22]`. */
  radiusRange?: RadiusRange
  /** Chart height in pixels. Defaults to 360. */
  height?: number
  /** Class names for the wrapper around the chart. */
  className?: string
  /** Returns the tooltip text of a row. Without it the default tooltip shows the channel values. */
  formatTooltip?: (datum: TDatum) => string
  /** Called with the focused row, or `null` when focus leaves the points. */
  onFocusChange?: (datum: TDatum | null) => void
  /** Called with the selected row, or `null` when the selection clears. */
  onSelect?: (datum: TDatum | null) => void
}

/** Scatter plot of prepared rows with area-scaled points, color legend, tooltip and keyboard focus. */
export function ScatterChart<TDatum>({
  data,
  getKey,
  x,
  y,
  size,
  color,
  ariaLabel,
  ariaDescription,
  xLabel,
  yLabel,
  colorLabel,
  colors = defaultColors,
  radiusRange = defaultRadiusRange,
  height = 360,
  className,
  formatTooltip,
  onFocusChange,
  onSelect,
}: ScatterChartProps<TDatum>) {
  const definition = useMemo(() => {
    const radius = sqrtRadiusScale(data.map(size), radiusRange)
    return defineChart({
      color: {
        legend: colorLegend({ label: colorLabel }),
        scale: () => scaleOrdinal<string, string>().range([...colors]),
      },
      marks: [
        dot(data, {
          color,
          fillOpacity: 0.7,
          key: getKey,
          r: size,
          rScale: radius,
          x,
          y,
        }),
      ],
      scales: {
        x: {
          axis: { label: xLabel },
          grid: true,
          nice: true,
          scale: scaleLinear,
        },
        y: {
          axis: { label: yLabel },
          grid: true,
          nice: true,
          scale: scaleLinear,
        },
      },
      tooltip: formatTooltip
        ? {
            format: ({ datum }: ChartPoint<TDatum, number, number>) =>
              formatTooltip(datum),
            use: tooltip,
          }
        : tooltip,
    })
  }, [
    data,
    getKey,
    x,
    y,
    size,
    color,
    xLabel,
    yLabel,
    colorLabel,
    colors,
    radiusRange,
    formatTooltip,
  ])

  return (
    <div className={className} data-slot="scatter-chart">
      <Chart<TDatum, number, number>
        ariaDescription={ariaDescription}
        ariaLabel={ariaLabel}
        definition={definition}
        height={height}
        onFocusChange={
          onFocusChange && ((point) => onFocusChange(point?.datum ?? null))
        }
        onSelect={onSelect && ((point) => onSelect(point?.datum ?? null))}
      />
    </div>
  )
}
