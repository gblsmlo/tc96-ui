import { Gauge } from '@tc96/primitives/gauge'

export interface SegmentedMeterProps {
  /** Class names merged into the root element. */
  className?: string
  /** Id of the element that names the meter. */
  labelledBy: string
  /** The value at which every segment is filled. */
  max: number
  /** Number of segments. Defaults to 10. */
  segments?: number
  /** The current value, clamped between 0 and `max`. */
  value: number
  /** Text read by assistive technology as the meter value. */
  valueText: string
}

export function filledSegments(value: number, max: number, segments: number) {
  if (max <= 0 || segments <= 0) return 0
  const ratio = Math.min(Math.max(value / max, 0), 1)
  return Math.round(ratio * segments)
}

/**
 * A segmented `Gauge` named by an external label, with the number of filled
 * segments exposed in `data-filled`. It never formats the value; `valueText`
 * is read by assistive technology.
 */
export function SegmentedMeter({
  className,
  labelledBy,
  max,
  segments = 10,
  value,
  valueText,
}: Readonly<SegmentedMeterProps>) {
  const safeMax = Math.max(max, 1)
  const filled = filledSegments(value, max, segments)

  return (
    <Gauge
      aria-labelledby={labelledBy}
      className={className}
      data-filled={filled}
      data-slot="segmented-meter"
      getAriaValueText={() => valueText}
      max={safeMax}
      segments={segments}
      size="lg"
      value={Math.min(Math.max(value, 0), safeMax)}
      variant="segmented"
    />
  )
}
