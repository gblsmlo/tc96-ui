import { Gauge } from '@tc96/primitives/gauge'
import type { ReactElement } from 'react'

/**
 * Progress meter of the XP earned toward a target, clamped between zero and
 * the target.
 */
export function XpMeter({
  'aria-label': ariaLabel,
  className,
  current,
  target,
}: Readonly<{
  /** Accessible name of the meter. */
  'aria-label': string
  /** Extra classes for the meter. */
  className?: string
  /** XP earned so far. */
  current: number
  /** XP that fills the meter. */
  target: number
}>): ReactElement {
  return (
    <Gauge
      aria-label={ariaLabel}
      className={className}
      data-slot="xp-meter"
      max={Math.max(target, 1)}
      value={Math.max(current, 0)}
    />
  )
}
