import { barX, type ChartPoint, defineChart, text } from '@tanstack/charts'
import { decorative } from '@tanstack/charts/mark/decorative'
import { crosshair } from '@tanstack/charts/crosshair'
import { scaleBand } from '@tanstack/charts/scales/band'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { tooltip } from '@tanstack/charts/tooltip'
import { useMemo } from 'react'
import { ChartHost, type ChartFrameProps } from './chart-host'
import { chartTheme } from './lib/chart-theme'

/** Props of `CategoryBarChart`. */
export interface CategoryBarChartProps<TDatum> extends ChartFrameProps {
  /** Prepared rows, one bar each, from top to bottom. */
  data: readonly TDatum[]
  /** Stable key of a row. */
  getKey: (datum: TDatum) => string
  /** Reads the category name of a row. */
  label: (datum: TDatum) => string
  /** Reads the value of a row. */
  value: (datum: TDatum) => number
  /** Formats the value written beside each bar and in the tooltip. */
  formatValue: (value: number) => string
  /** Color of every bar, or of each row. Defaults to `var(--chart-1)`. */
  color?: string | ((datum: TDatum, index: number) => string)
  /** Writes the tooltip of a row, in place of the name and value. */
  formatTooltip?: (datum: TDatum) => string
}

interface CategoryRow<TDatum> {
  color: string
  datum: TDatum
  key: string
  label: string
  value: number
}

const rowHeight = 36
const chartPadding = 16
const characterWidth = 7
const labelGap = 6

/** Horizontal bars from zero with the value beside each one, to rank categories. */
export function CategoryBarChart<TDatum>({
  color = 'var(--chart-1)',
  data,
  formatTooltip,
  formatValue,
  getKey,
  height = Math.max(data.length, 1) * rowHeight + chartPadding,
  label,
  value,
  ...props
}: Readonly<CategoryBarChartProps<TDatum>>) {
  const definition = useMemo(() => {
    type Row = CategoryRow<TDatum>
    const rows: Row[] = data.map((datum, index) => ({
      color: typeof color === 'string' ? color : color(datum, index),
      datum,
      key: getKey(datum),
      label: label(datum),
      value: value(datum),
    }))
    const labels = new Map(rows.map((row) => [row.key, row.label]))
    const longest = Math.max(
      0,
      ...rows.map((row) => formatValue(row.value).length),
    )

    return defineChart({
      focus: 'group-y',
      margin: { right: longest * characterWidth + labelGap * 2 },
      marks: [
        crosshair({
          x: false,
          y: { band: { fill: 'var(--muted)', fillOpacity: 1 } },
        }),
        barX(rows, {
          fill: (row) => row.color,
          key: (row) => row.key,
          radius: { end: 4 },
          x: (row) => row.value,
          y: (row) => row.key,
        }),
        decorative(
          text(rows, {
            anchor: 'start',
            dx: labelGap,
            fill: 'var(--foreground)',
            fontWeight: 500,
            key: (row) => row.key,
            text: (row) => formatValue(row.value),
            x: (row) => Math.max(0, row.value),
            y: (row) => row.key,
          }),
        ),
      ],
      maxFocusDistance: Number.POSITIVE_INFINITY,
      scales: {
        x: { axis: false, scale: scaleLinear },
        y: {
          axis: {
            line: false,
            tickLabels: { fontSize: 12 },
            ticks: {
              format: (key: string) => labels.get(key) ?? '',
              padding: 8,
              size: 0,
            },
          },
          scale: () => scaleBand<string>().padding(0.28),
        },
      },
      theme: chartTheme,
      tooltip: {
        ...(formatTooltip
          ? {
              format: ({ datum }: ChartPoint<Row, number, string>) =>
                formatTooltip(datum.datum),
            }
          : {
              content: (
                points: readonly ChartPoint<Row, number, string>[],
              ) => ({
                rows: points.map(({ datum }) => ({
                  color: datum.color,
                  label: datum.label,
                  value: formatValue(datum.value),
                })),
              }),
            }),
        use: tooltip,
      },
    })
  }, [color, data, formatTooltip, formatValue, getKey, label, value])

  return (
    <ChartHost
      definition={definition}
      height={height}
      slot="category-bar-chart"
      {...props}
    />
  )
}
