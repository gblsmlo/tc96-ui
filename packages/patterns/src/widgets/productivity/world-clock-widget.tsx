'use client'

import { CardPanel } from '@tc96/primitives/card'
import { splitTimeOfDay, type TimeOfDayOptions } from '@tc96/core/helpers/time'
import { cn } from '@tc96/utils'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { WidgetShell } from '../shared/widget-shell'

/** A clock shown in `WorldClockWidget`. */
export interface WorldClock {
  /** Stable key of the clock. */
  id: string
  /** Place name. */
  label: ReactNode
  /** Secondary text, such as the offset or the day. */
  meta?: ReactNode
  /** IANA time zone of the place. */
  timeZone: string
}

/** Props of `WorldClockWidget`. */
export interface WorldClockWidgetProps
  extends
    Omit<ComponentProps<'div'>, 'children' | 'title'>,
    Omit<TimeOfDayOptions, 'timeZone'> {
  /** Clocks in display order. */
  clocks: readonly WorldClock[]
  /** Accessible name of the card. Defaults to `Relógios`. */
  label?: string
  /** Instant every clock shows; the clocks update every second when omitted. */
  now?: Date
  /** Shows the seconds. Defaults to `true`. */
  showSeconds?: boolean
}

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
export function WorldClockWidget({
  className,
  clocks,
  hourCycle,
  label = 'Relógios',
  locale,
  now,
  showSeconds = true,
  ...props
}: Readonly<WorldClockWidgetProps>): ReactElement {
  const instant = useTickingNow(now)
  const dateTime = instant.toISOString()

  return (
    <WidgetShell
      aria-label={label}
      className={className}
      data-widget="world-clock"
      {...props}
    >
      <CardPanel className="py-5">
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
      </CardPanel>
    </WidgetShell>
  )
}
