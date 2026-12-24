import { type ChartPoint, defineChart } from '@tanstack/charts'
import { pie, type PieDatum, polar, radialArc } from '@tanstack/charts/polar'
import { tooltip } from '@tanstack/charts/tooltip'
import { useMemo } from 'react'
import { ChartHost, type ChartFrameProps } from './chart-host'
import { chartColors, chartTheme } from './lib/chart-theme'

/** Props of `DonutChart`. */
export interface DonutChartProps<TDatum> extends ChartFrameProps {
  /** Prepared rows, one slice each, clockwise from the top. */
  data: readonly TDatum[]
  /** Stable key of a row. */
  getKey: (datum: TDatum) => string
  /** Reads the name of a slice. */
  label: (datum: TDatum) => string
  /** Reads the value of a slice; a negative one counts as zero. */
  value: (datum: TDatum) => number
  /** Formats the value in the tooltip. */
  formatValue: (value: number) => string
  /** Colors of the slices, in order. Defaults to the `--chart-1` to `--chart-5` tokens. */
  colors?: readonly string[]
}

interface Slice {
  amount: number
  color: string
  key: string
  label: string
}

const gapAngle = Math.PI / 90

/** Ring of slices, to read the share of each part of a whole. */
export function DonutChart<TDatum>({
  colors = chartColors,
  data,
  formatValue,
  getKey,
  height = 220,
  label,
  value,
  ...props
}: Readonly<DonutChartProps<TDatum>>) {
  const definition = useMemo(() => {
    const slices: Slice[] = data.map((datum, index) => ({
      amount: Math.max(0, value(datum)),
      color: colors[index % colors.length] ?? 'currentColor',
      key: getKey(datum),
      label: label(datum),
    }))
    const drawn = slices.filter((slice) => slice.amount > 0)

    return defineChart({
      guides: false,
      marks: [
        polar({
          inset: 4,
          marks: [
            radialArc(
              pie(drawn, {
                gapAngle: drawn.length > 1 ? gapAngle : 0,
                value: (slice) => slice.amount,
              }),
              {
                cornerRadius: 2,
                fill: (slice) => slice.color,
                innerRadius: ({ radius }) => radius * 0.66,
                key: (slice) => slice.key,
              },
            ),
          ],
          scales: { angle: null, radius: null },
        }),
      ],
      scales: { x: null, y: null },
      theme: chartTheme,
      tooltip: {
        content: (
          points: readonly ChartPoint<PieDatum<Slice>, number, number>[],
        ) => ({
          rows: points.map(({ datum }) => ({
            color: datum.color,
            label: datum.label,
            value: formatValue(datum.amount),
          })),
        }),
        use: tooltip,
      },
    })
  }, [colors, data, formatValue, getKey, label, value])

  return (
    <ChartHost
      definition={definition}
      height={height}
      slot="donut-chart"
      {...props}
    />
  )
}
