import { cn } from '@tc96/utils'
import type { ComponentProps, ReactNode } from 'react'

/** Shape of the swatch: a filled square, a dashed outline or a line. */
export type ChartLegendMarker = 'dashed' | 'line' | 'solid'

/** One entry of `ChartLegend`. */
export interface ChartLegendItem {
  /** CSS color of the swatch. */
  color: string
  /** Stable key of the entry. */
  id: string
  /** Name of the series or slice. */
  label: ReactNode
  /** Shape of the swatch. Defaults to `solid`. */
  marker?: ChartLegendMarker
  /** Value written after the name. */
  value?: ReactNode
}

/** Props of `ChartLegend`. */
export interface ChartLegendProps extends Omit<
  ComponentProps<'ul'>,
  'children'
> {
  /** Entries, in series order. */
  items: readonly ChartLegendItem[]
  /** `wrap` starts a new line when there is no room; `row` keeps one line across the full width and cuts the names that do not fit. Defaults to `wrap`. */
  layout?: 'row' | 'wrap'
}

function Swatch({
  color,
  marker,
}: Readonly<Required<Pick<ChartLegendItem, 'color' | 'marker'>>>) {
  if (marker === 'line') {
    return (
      <span
        aria-hidden="true"
        className="h-0.5 w-3.5 shrink-0"
        style={{ backgroundColor: color }}
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        'size-2.5 shrink-0 rounded-sm border-2',
        marker === 'dashed' && 'border-dashed bg-transparent',
      )}
      style={{
        backgroundColor: marker === 'dashed' ? undefined : color,
        borderColor: color,
      }}
    />
  )
}

/** List that ties each color of a chart to its series, with an optional value. */
export function ChartLegend({
  className,
  items,
  layout = 'wrap',
  ...props
}: Readonly<ChartLegendProps>) {
  return (
    <ul
      className={cn(
        'm-0 flex list-none p-0 text-muted-foreground text-xs',
        layout === 'row'
          ? 'justify-between gap-x-2'
          : 'flex-wrap gap-x-4 gap-y-1.5',
        className,
      )}
      data-layout={layout}
      data-slot="chart-legend"
      {...props}
    >
      {items.map(({ color, id, label, marker = 'solid', value }) => (
        <li
          className="flex min-w-0 items-center gap-1.5"
          data-series={id}
          key={id}
        >
          <Swatch color={color} marker={marker} />
          <span className={layout === 'row' ? 'truncate' : undefined}>
            {label}
          </span>
          {value === undefined ? null : (
            <span className="font-medium text-foreground tabular-nums">
              {value}
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}
