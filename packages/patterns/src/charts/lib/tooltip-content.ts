import type { ChartTooltipContent } from '@tanstack/charts'
import type { SeriesRow } from './series'

export interface SeriesTooltipOptions {
  formatValue: (value: number) => string
  /** One series needs no name: the row label takes its place. */
  single: boolean
  x: (index: number) => string
}

export function seriesTooltipContent<TDatum>(
  rows: readonly SeriesRow<TDatum>[],
  { formatValue, single, x }: SeriesTooltipOptions,
): ChartTooltipContent {
  const [first] = rows
  if (!first) return { rows: [] }
  const title = x(first.index)
  const entries = rows.flatMap(({ color, series, value }) =>
    value === null
      ? []
      : [
          {
            color,
            label: single ? title : series.label,
            value: formatValue(value),
          },
        ],
  )
  return single ? { rows: entries } : { rows: entries, title }
}
