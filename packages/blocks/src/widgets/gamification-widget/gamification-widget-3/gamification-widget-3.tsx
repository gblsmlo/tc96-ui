import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { MetricPill } from '@tc96/patterns/widgets/shared/metric-pill'
import {
  clampRatio,
  ProgressRing,
} from '@tc96/patterns/widgets/shared/progress-ring'
import { InlineLoadState } from '../shared/inline-load-state'
import { GamificationWidget3Skeleton } from './gamification-widget-3-skeleton'
import { defaultGamificationWidget3Labels } from './labels'
import type { GamificationWidget3Props } from './types'

/** Footer strip with a score ring and metric pills. */
export function GamificationWidget3({
  className,
  error,
  labels: labelsProp,
  metrics,
  onRetry,
  pending,
  score,
  ...props
}: Readonly<GamificationWidget3Props>): ReactElement {
  const labels = { ...defaultGamificationWidget3Labels, ...labelsProp }

  return (
    <div
      className={cn(
        'flex min-w-80 items-center justify-between gap-3 text-sm',
        className,
      )}
      data-widget="progress-footer"
      {...props}
    >
      {pending || error || !score ? (
        <InlineLoadState
          error={!pending && error}
          labels={labels}
          onRetry={onRetry}
          skeleton={<GamificationWidget3Skeleton />}
        />
      ) : (
        <>
          <ul className="flex min-w-0 items-center gap-2">
            {metrics.map((metric) => (
              <MetricPill
                as="li"
                className="min-w-0"
                key={metric.id}
                tone={metric.tone}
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
              ratio={
                score.value === null ? 0 : clampRatio(score.value, score.max)
              }
              strokeWidth={12}
            />
            {score.display}
            {score.value === null ? null : (
              <span className="sr-only"> {score.srLabel}</span>
            )}
          </span>
        </>
      )}
    </div>
  )
}
