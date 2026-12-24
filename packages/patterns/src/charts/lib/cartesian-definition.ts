import {
  areaY,
  barY,
  type ChartPoint,
  defineChart,
  group,
  lineY,
  stack,
} from '@tanstack/charts'
import { decorative } from '@tanstack/charts/mark/decorative'
import { crosshair } from '@tanstack/charts/crosshair'
import { scaleBand } from '@tanstack/charts/scales/band'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { scalePoint } from '@tanstack/charts/scales/point'
import { tooltip } from '@tanstack/charts/tooltip'
import { chartTheme, gridLine } from './chart-theme'
import { monotoneCurve } from './monotone-curve'
import {
  type ChartSeries,
  type MarkedSeries,
  type SeriesRow,
  toSeriesRows,
} from './series'
import { seriesTooltipContent } from './tooltip-content'

export interface CartesianOptions<TDatum> {
  areaFill: 'gradient' | 'solid'
  baseline: 'data' | 'zero'
  data: readonly TDatum[]
  formatAxisValue: (value: number) => string
  formatTooltip:
    ((datum: TDatum, series: ChartSeries<TDatum>) => string) | undefined
  formatValue: (value: number) => string
  isProjected: ((datum: TDatum) => boolean) | undefined
  series: readonly MarkedSeries<TDatum>[]
  showValueAxis: boolean
  stacked: boolean
  x: (datum: TDatum) => string
}

const barWidth = 32
const groupedBarWidth = 48
const lineDash = '5 4'
const projectionDash = '4 3'

export function cartesianDefinition<TDatum>({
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
}: CartesianOptions<TDatum>) {
  type Row = SeriesRow<TDatum>

  const labels = data.map(x)
  const labelOf = (index: number) => labels[index] ?? ''
  const positions = data.map((_, index) => index)
  const rows = toSeriesRows(data, series, { baseline, stacked })
  const drawnAs = (mark: MarkedSeries<TDatum>['mark']) =>
    series.filter((item) => item.mark === mark)
  const rowsOf = (item: MarkedSeries<TDatum>) =>
    rows.filter((row) => row.series === item)

  const areas = drawnAs('area')
  const bars = drawnAs('bar')
  const lines = drawnAs('line')
  const barRows = rows.filter((row) => row.series.mark === 'bar')
  const projected = (row: Row) => isProjected?.(row.datum) ?? false
  const hasBars = bars.length > 0
  const grouped = !stacked && bars.length > 1

  const position = {
    key: (row: Row) => row.key,
    x: (row: Row) => row.index,
    z: (row: Row) => row.series.id,
  }
  const barOptions = {
    ...position,
    fill: (row: Row) => row.color,
    layout: stacked
      ? stack()
      : grouped
        ? group({
            scale: scaleBand<string>()
              .domain(bars.map((item) => item.id))
              .paddingInner(0.12),
          })
        : undefined,
    maxThickness: grouped ? groupedBarWidth : barWidth,
    radius: stacked ? { end: 4, stack: 'outer' as const } : { end: 4 },
    y: (row: Row) => row.value,
  }
  const lineOf = (item: MarkedSeries<TDatum>) =>
    lineY(rowsOf(item), {
      ...position,
      curve: monotoneCurve,
      id: `line-${item.id}`,
      stroke: (row) => row.color,
      strokeDasharray: item.dashed ? lineDash : undefined,
      strokeWidth: 2,
      y: (row) => row.end,
    })
  const gradientId = (item: MarkedSeries<TDatum>) =>
    `area-${series.indexOf(item)}`

  // Bars put zero in the value range even with no rows, so a chart that starts
  // at the data has no bar mark, and a line chart that starts at zero has one.
  const barMarks =
    baseline === 'data'
      ? []
      : [
          barY(
            barRows.filter((row) => !projected(row)),
            { ...barOptions, id: 'bars' },
          ),
          barY(barRows.filter(projected), {
            ...barOptions,
            fillOpacity: 0.3,
            id: 'projected-bars',
            stroke: (row) => row.color,
            strokeDasharray: projectionDash,
            strokeWidth: 1.5,
          }),
        ]

  return defineChart({
    focus: 'group-x',
    gradients:
      areaFill === 'gradient'
        ? areas.map((item) => {
            const color = rowsOf(item)[0]?.color ?? 'currentColor'
            return {
              id: gradientId(item),
              stops: [
                { color, offset: 0, opacity: 0.24 },
                { color, offset: 1, opacity: 0 },
              ],
              x1: 0,
              x2: 0,
              y1: 0,
              y2: 1,
            }
          })
        : [],
    marks: [
      crosshair({
        x: hasBars
          ? { band: { fill: 'var(--muted)', fillOpacity: 1 } }
          : { stroke: 'var(--border)', strokeOpacity: 1 },
        y: false,
      }),
      ...areas.map((item) =>
        decorative(
          areaY(rowsOf(item), {
            ...position,
            curve: monotoneCurve,
            fill:
              areaFill === 'gradient'
                ? `url(#${gradientId(item)})`
                : (row) => row.color,
            fillOpacity: areaFill === 'gradient' ? 1 : 0.3,
            id: `area-${item.id}`,
            y1: (row) => row.start,
            y2: (row) => row.end,
          }),
        ),
      ),
      ...barMarks,
      ...areas.map(lineOf),
      ...lines.map(lineOf),
    ],
    maxFocusDistance: Number.POSITIVE_INFINITY,
    scales: {
      x: {
        axis: {
          line: false,
          tickLabels: { fontSize: 12, thin: { minGap: 12, priority: 'ends' } },
          ticks: { format: labelOf, padding: 8, size: 0 },
        },
        scale: hasBars
          ? () => scaleBand<number>().domain(positions).padding(0.24)
          : () => scalePoint<number>().domain(positions),
      },
      y: {
        axis: showValueAxis
          ? {
              line: false,
              tickLabels: { fontSize: 12 },
              ticks: { count: 4, format: formatAxisValue, padding: 8, size: 0 },
            }
          : false,
        grid: showValueAxis ? gridLine : false,
        nice: baseline === 'zero',
        scale: scaleLinear,
      },
    },
    theme: chartTheme,
    tooltip: {
      anchor: 'group-center',
      ...(formatTooltip
        ? {
            formatGroup: (points: readonly ChartPoint<Row, number, number>[]) =>
              points
                .map(({ datum }) => formatTooltip(datum.datum, datum.series))
                .join('\n'),
          }
        : {
            content: (points: readonly ChartPoint<Row, number, number>[]) =>
              seriesTooltipContent(
                points.map((point) => point.datum),
                { formatValue, single: series.length === 1, x: labelOf },
              ),
          }),
      use: tooltip,
    },
  })
}
