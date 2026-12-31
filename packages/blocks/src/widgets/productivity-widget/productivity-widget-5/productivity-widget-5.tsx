'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { splitTimeOfDay } from '@tc96/core/helpers/time'
import { cn } from '@tc96/utils'
import { type ReactElement, useEffect, useState } from 'react'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { ProductivityWidget5Skeleton } from './productivity-widget-5-skeleton'
import { defaultProductivityWidget5Labels } from './labels'
import type { ProductivityWidget5Props } from './types'

function useTickingNow(now: Date | undefined): Date {
  const [ticking, setTicking] = useState(() => now ?? new Date())

  useEffect(() => {
    if (now) return
    const interval = setInterval(() => setTicking(new Date()), 1000)
    return () => clearInterval(interval)
  }, [now])

  return now ?? ticking
}

/** Card with the current time in several time zones. */
export function ProductivityWidget5({
  className,
  clocks,
  error,
  hourCycle,
  labels: labelsProp,
  locale: localeProp,
  now,
  onRetry,
  pending,
  showSeconds = true,
  ...props
}: Readonly<ProductivityWidget5Props>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const labels = { ...defaultProductivityWidget5Labels, ...labelsProp }
  const instant = useTickingNow(now)
  const dateTime = instant.toISOString()

  return (
    <Widget
      empty={clocks.length ? undefined : labels.empty}
      error={error}
      labels={labels}
      onRetry={onRetry}
      pending={pending}
      skeleton={<ProductivityWidget5Skeleton />}
      aria-label={labels.title}
      className={className}
      data-widget="world-clock"
      {...props}
    >
      <div className="grid auto-cols-fr grid-flow-col divide-x divide-border/40">
        {clocks.map((clock) => {
          const parts = splitTimeOfDay(instant, {
            timeZone: clock.timeZone,
            ...(hourCycle ? { hourCycle } : {}),
            ...(locale ? { locale } : {}),
          })
          return (
            <div
              className="grid min-w-0 gap-1 px-5"
              data-slot="world-clock-item"
              key={clock.id}
            >
              <time
                className="whitespace-nowrap font-medium text-3xl leading-tight tracking-tight tabular-nums"
                dateTime={dateTime}
              >
                {parts.hourMinute}
                <span
                  className={cn(
                    'text-base text-muted-foreground',
                    showSeconds ? undefined : 'sr-only',
                  )}
                >
                  {showSeconds ? parts.second : null}
                  {parts.dayPeriod}
                </span>
              </time>
              <span className="truncate text-sm">{clock.label}</span>
              {clock.meta ? (
                <span className="truncate text-muted-foreground text-xs">
                  {clock.meta}
                </span>
              ) : null}
            </div>
          )
        })}
      </div>
    </Widget>
  )
}
