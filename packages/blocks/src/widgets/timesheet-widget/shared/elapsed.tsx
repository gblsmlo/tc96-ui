'use client'

import { cn } from '@tc96/utils'
import { type ReactElement, useEffect, useState } from 'react'
import { formatElapsed } from './duration'

/** Whole minutes since `startedAt`, at least one. */
export function minutesSince(startedAt: Date): number {
  return Math.max(1, Math.round((Date.now() - startedAt.getTime()) / 60_000))
}

/** Seconds since `startedAt`, or `0` while it is `null`; `0` too on the server and in the first render, so both write the same text. */
function useElapsedSeconds(startedAt: Date | null): number {
  const [now, setNow] = useState<number | null>(null)
  const running = startedAt !== null

  useEffect(() => {
    if (!running) return
    const tick = () => setNow(Date.now())
    const first = setTimeout(tick)
    const interval = setInterval(tick, 1000)
    return () => {
      clearTimeout(first)
      clearInterval(interval)
    }
  }, [running])

  return now === null || !startedAt
    ? 0
    : Math.max(0, Math.floor((now - startedAt.getTime()) / 1000))
}

/** The time of a timer, second by second; it stands still while `startedAt` is `null`. */
export function Elapsed({
  before = 0,
  className,
  label,
  startedAt,
}: Readonly<{
  /** Seconds measured before `startedAt`. */
  before?: number
  className?: string
  label: string
  startedAt: Date | null
}>): ReactElement {
  return (
    <span
      aria-label={label}
      className={cn('whitespace-nowrap tabular-nums', className)}
      data-slot="timesheet-elapsed"
      role="timer"
    >
      {formatElapsed(before + useElapsedSeconds(startedAt))}
    </span>
  )
}
