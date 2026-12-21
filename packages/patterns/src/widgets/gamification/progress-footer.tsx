import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { MetricPill, type MetricPillTone } from '../shared/metric-pill'
import { clampRatio, ProgressRing } from '../shared/progress-ring'

/** A figure shown as a pill in `ProgressFooter`. */
export interface ProgressFooterMetric {
  /** Icon shown before the value. */
  icon: ReactNode
  /** Stable key of the metric. */
  id: string
  /** Color of the pill. */
  tone?: MetricPillTone
  /** Figure shown in the pill. */
  value: ReactNode
}

/** Score shown in the ring of `ProgressFooter`. */
export interface ProgressFooterScore {
  /** Text drawn in the center of the ring. */
  display: ReactNode
  /** Value that fills the ring. */
  max: number
  /** Text read by screen readers after the score. */
  srLabel: string
  /** Current score; `null` draws an empty ring with no screen reader label. */
  value: number | null
}

/** Props of `ProgressFooter`. */
export interface ProgressFooterProps extends Omit<
  ComponentProps<'div'>,
  'children'
> {
  /** Pills shown beside the ring. */
  metrics: readonly ProgressFooterMetric[]
  /** Score drawn in the ring. */
  score: ProgressFooterScore
}

/** Footer strip with a score ring and metric pills. */
export function ProgressFooter({
  className,
  metrics,
  score,
  ...props
}: Readonly<ProgressFooterProps>): ReactElement {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-3 text-sm',
        className,
      )}
      data-widget="progress-footer"
      {...props}
    >
      <ul className="flex min-w-0 items-center gap-2">
        {metrics.map((metric) => (
          <MetricPill
            as="li"
            className="min-w-0"
            key={metric.id}
            {...(metric.tone ? { tone: metric.tone } : {})}
          >
            {metric.icon}
            <span className="truncate">{metric.value}</span>
          </MetricPill>
        ))}
      </ul>
      <span
        className={cn(
          'inline-flex shrink-0 items-center gap-2 font-medium tabular-nums',
          score.value === null && 'text-muted-foreground',
        )}
        data-slot="progress-footer-score"
      >
        <ProgressRing
          className="size-7"
          empty={score.value === null}
          ratio={score.value === null ? 0 : clampRatio(score.value, score.max)}
          strokeWidth={12}
        />
        {score.display}
        {score.value === null ? null : (
          <span className="sr-only"> {score.srLabel}</span>
        )}
      </span>
    </div>
  )
}
