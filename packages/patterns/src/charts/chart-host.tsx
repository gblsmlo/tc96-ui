import type { ChartValue, DomChartDefinition } from '@tanstack/charts'
import { Chart, type ChartProps } from '@tanstack/charts/react'
import { cn } from '@tc96/utils'

/** Props every chart takes. */
export interface ChartFrameProps {
  /** Accessible name of the chart. */
  ariaLabel: string
  /** Accessible description of the chart, for what the name does not say. */
  ariaDescription?: string
  /** Class names for the wrapper around the chart. */
  className?: string
  /** Chart height in pixels. */
  height?: number
}

type ChartHostProps<
  TDatum,
  TX extends ChartValue,
  TY extends ChartValue,
> = Pick<
  ChartProps<TDatum, TX, TY>,
  | 'ariaDescription'
  | 'ariaLabel'
  | 'className'
  | 'height'
  | 'onFocusChange'
  | 'onSelect'
> & {
  definition: DomChartDefinition<TDatum, TX, TY>
  slot: string
}

export function ChartHost<
  TDatum,
  TX extends ChartValue,
  TY extends ChartValue,
>({ className, slot, ...props }: Readonly<ChartHostProps<TDatum, TX, TY>>) {
  return (
    <div
      className={cn(
        'min-w-0 text-muted-foreground text-xs [--ts-chart-tooltip-background:var(--popover)] [--ts-chart-tooltip-border-radius:var(--radius-lg)] [--ts-chart-tooltip-border:1px_solid_var(--border)] [--ts-chart-tooltip-color:var(--popover-foreground)] [--ts-chart-tooltip-shadow:var(--chart-shadow)]',
        className,
      )}
      data-slot={slot}
    >
      <Chart<TDatum, TX, TY> {...props} />
    </div>
  )
}
