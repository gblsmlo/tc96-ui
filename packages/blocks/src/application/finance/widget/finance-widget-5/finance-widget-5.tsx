import { MeterPrimitive } from '@tc96/primitives/meter'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import type { WidgetTone } from '@tc96/patterns'
import { WidgetFrame } from '@tc96/patterns/widgets/shared/widget-frame'
import { FinanceWidget5Skeleton } from './finance-widget-5-skeleton'
import { defaultFinanceWidget5Labels } from './labels'
import type { FinanceWidget5Props } from './types'

const indicatorTones: Record<WidgetTone, string> = {
  destructive: 'bg-destructive',
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
}

/** Card with a striped scale that shows where a score falls. */
export function FinanceWidget5({
  action,
  className,
  error,
  labels: labelsProp,
  max = 100,
  min = 0,
  onRetry,
  pending,
  score,
  stats,
  title,
  tone = 'success',
  ...props
}: Readonly<FinanceWidget5Props>): ReactElement {
  const labels = { ...defaultFinanceWidget5Labels, ...labelsProp }
  const accessibleMeterLabel =
    labels.meter ?? (typeof title === 'string' ? title : 'Score')

  return (
    <WidgetFrame
      action={action}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending || (!error && score === undefined)}
      skeleton={<FinanceWidget5Skeleton />}
      title={title}
      className={className}
      data-widget="risk-score"
      {...props}
    >
      {stats?.length ? <StatList stats={stats} /> : null}
      {score === undefined ? null : (
        <MeterPrimitive.Root
          aria-label={accessibleMeterLabel}
          className="grid gap-2"
          data-slot="risk-score-meter"
          max={max}
          min={min}
          value={score}
        >
          <MeterPrimitive.Track className="relative block h-7 overflow-hidden rounded-md bg-[repeating-linear-gradient(90deg,var(--border)_0_2px,transparent_2px_5px)]">
            <MeterPrimitive.Indicator
              className={cn(
                'block h-full rounded-md transition-[width] duration-slow',
                indicatorTones[tone],
              )}
              data-tone={tone}
            />
          </MeterPrimitive.Track>
          <div className="flex justify-between gap-3 text-muted-foreground text-xs">
            <span>{labels.low}</span>
            <span>{labels.high}</span>
          </div>
        </MeterPrimitive.Root>
      )}
    </WidgetFrame>
  )
}
