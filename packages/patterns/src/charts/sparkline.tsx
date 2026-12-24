import { areaY, defineChart, lineY } from '@tanstack/charts'
import { decorative } from '@tanstack/charts/mark/decorative'
import { Chart } from '@tanstack/charts/react'
import { scaleLinear } from '@tanstack/charts/scales/linear'
import { cn } from '@tc96/utils'
import { useMemo } from 'react'
import { monotoneCurve } from './lib/monotone-curve'

/** Props of `Sparkline`. */
export interface SparklineProps {
  /** Values in order; nothing is drawn below two. */
  points: readonly number[]
  /**
   * Accessible name of the chart. Without it the sparkline is hidden from
   * assistive technology, for a value the screen already writes.
   */
  ariaLabel?: string
  /** Class names for the wrapper; its width sets the width of the chart. */
  className?: string
  /** Color of the line and of the fill. Defaults to `var(--chart-1)`. */
  color?: string
  /** Fills the area under the line. Defaults to `false`. */
  filled?: boolean
  /** Chart height in pixels. Defaults to 40. */
  height?: number
}

const strokeRoom = 2

/** Small trend line without axes or tooltip, to sit beside a number. */
export function Sparkline({
  ariaLabel,
  className,
  color = 'var(--chart-1)',
  filled = false,
  height = 40,
  points,
}: Readonly<SparklineProps>) {
  const definition = useMemo(() => {
    const lowest = Math.min(...points)
    const x = (_: number, { index }: { index: number }) => index
    const y = (point: number) => point

    return defineChart({
      focus: false,
      gradients: [
        {
          id: 'fill',
          stops: [
            { color, offset: 0, opacity: 0.4 },
            { color, offset: 1, opacity: 0 },
          ],
          x1: 0,
          x2: 0,
          y1: 0,
          y2: 1,
        },
      ],
      guides: false,
      keyboard: false,
      margin: strokeRoom,
      marks: [
        ...(filled
          ? [
              decorative(
                areaY(points, {
                  curve: monotoneCurve,
                  fill: 'url(#fill)',
                  fillOpacity: 1,
                  x,
                  y1: lowest,
                  y2: y,
                }),
              ),
            ]
          : []),
        decorative(
          lineY(points, {
            curve: monotoneCurve,
            stroke: color,
            strokeWidth: 2,
            x,
            y,
          }),
        ),
      ],
      pointer: false,
      scales: { x: { scale: scaleLinear }, y: { scale: scaleLinear } },
    })
  }, [color, filled, points])

  if (points.length < 2) return null

  return (
    <div
      aria-hidden={ariaLabel === undefined}
      className={cn('min-w-0', className)}
      data-slot="sparkline"
    >
      <Chart
        ariaLabel={ariaLabel ?? ''}
        definition={definition}
        height={height}
        initialWidth={160}
        tabIndex={-1}
      />
    </div>
  )
}
