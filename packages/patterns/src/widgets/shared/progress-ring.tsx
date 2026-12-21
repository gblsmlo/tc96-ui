import { GaugeRing } from '@tc96/primitives/gauge'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'

/** Props of `ProgressRing`. */
export interface ProgressRingProps extends Omit<
  ComponentProps<'div'>,
  'children'
> {
  /** Content centered inside the ring. */
  children?: ReactNode
  /** Draws the ring with no progress. Defaults to `false`. */
  empty?: boolean
  /** Filled share of the ring, from 0 to 1. */
  ratio: number
  /** Thickness of the ring stroke. Defaults to 10. */
  strokeWidth?: number
}

/**
 * Returns `current / target` clamped between 0 and 1, or 0 when `target` is
 * not positive.
 */
export function clampRatio(current: number, target: number): number {
  return target > 0 ? Math.min(Math.max(current / target, 0), 1) : 0
}

/** Circular progress indicator with room for content in its center. */
export function ProgressRing({
  children,
  className,
  empty = false,
  ratio,
  strokeWidth = 10,
  ...props
}: Readonly<ProgressRingProps>): ReactElement {
  return (
    <GaugeRing
      className={cn('size-10', className)}
      data-slot="progress-ring"
      empty={empty}
      ratio={ratio}
      strokeWidth={strokeWidth}
      {...props}
    >
      {children}
    </GaugeRing>
  )
}
