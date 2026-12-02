import { barX, defineChart, text } from '@tanstack/charts'
import { scaleBand } from '@tanstack/charts/scales/band'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { tooltip } from '@tanstack/charts/tooltip'
import { useMemo } from 'react'
import { TanstackChartFrame, tanstackChartTheme } from './tanstack-chart-frame'

export interface CategoryBarDatum {
  id: string
  label: string
  value: number
}

export interface CategoryBarChartProps {
  /** CSS color of the series. */
  color?: string
  /** Data points of the chart. */
  data: readonly CategoryBarDatum[]
  /** Formats a numeric value for display. */
  formatValue: (value: number) => string
  /** Accessible name of the chart. */
  label: string
  /** Text alternative describing the chart data. */
  summary: string
  /** Builds the tooltip text of a datum. */
  tooltipText: (datum: CategoryBarDatum) => string
}

const rowHeight = 36

/**
 * Bar chart of one value per category, with a text summary for screen readers.
 */
export function CategoryBarChart({
  color = 'var(--chart-1)',
  data,
  formatValue,
  label,
  summary,
  tooltipText,
}: Readonly<CategoryBarChartProps>) {
  const definition = useMemo(
    () =>
      defineChart({
        focus: 'group-y',
        marks: [
          barX(data, {
            fill: color,
            key: (datum) => datum.id,
            radius: { end: 4 },
            x: (datum) => datum.value,
            y: (datum) => datum.label,
          }),
          text(data, {
            anchor: 'start',
            dx: 6,
            fill: 'var(--foreground)',
            fontWeight: 500,
            key: (datum) => `${datum.id}-value`,
            text: (datum) => formatValue(datum.value),
            x: (datum) => datum.value,
            y: (datum) => datum.label,
          }),
        ],
        margin: { right: 72 },
        scales: {
          x: { axis: false, nice: true, scale: scaleLinear },
          y: { scale: () => scaleBand<string>().padding(0.28) },
        },
        theme: tanstackChartTheme,
        tooltip: {
          format: ({ datum }: { datum: CategoryBarDatum }) =>
            tooltipText(datum),
          use: tooltip,
        },
      }),
    [color, data, formatValue, tooltipText],
  )

  return (
    <TanstackChartFrame
      definition={definition}
      height={Math.max(data.length, 1) * rowHeight + 16}
      label={label}
      summary={summary}
    />
  )
}
