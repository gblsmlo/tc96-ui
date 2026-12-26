import {
  Meter,
  MeterFooter,
  MeterIndicator,
  MeterTrack,
} from '@tc96/primitives/meter'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import type { WidgetTone } from '@tc96/patterns'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetTextClassName } from '@tc96/patterns/widgets/shared/widget-scale'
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
    <Widget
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
        <Meter
          aria-label={accessibleMeterLabel}
          data-slot="risk-score-meter"
          max={max}
          min={min}
          value={score}
        >
          <MeterTrack className="relative h-7 rounded-md bg-transparent bg-[repeating-linear-gradient(90deg,var(--border)_0_2px,transparent_2px_5px)]">
            <MeterIndicator
              className={cn('block h-full rounded-md', indicatorTones[tone])}
              data-tone={tone}
            />
          </MeterTrack>
          <MeterFooter className="gap-3">
            <span className={widgetTextClassName.caption}>{labels.low}</span>
            <span className={widgetTextClassName.caption}>{labels.high}</span>
          </MeterFooter>
        </Meter>
      )}
    </Widget>
  )
}
