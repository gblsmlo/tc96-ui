'use client'

import { cn } from '@tc96/utils'
import { type ReactElement, useEffect, useState } from 'react'
import { formatElapsed } from './duration'

/** Whole minutes since `startedAt`, at least one. */
export function minutesSince(startedAt: Date): number {
  return Math.max(1, Math.round((Date.now() - startedAt.getTime()) / 60_000))
}

/** Seconds since `startedAt`; `0` on the server and in the first render, so both write the same text. */
function useElapsedSeconds(startedAt: Date): number {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setNow(Date.now())
    const first = setTimeout(tick)
    const interval = setInterval(tick, 1000)
    return () => {
      clearTimeout(first)
      clearInterval(interval)
    }
  }, [])

  return now === null
    ? 0
    : Math.max(0, Math.floor((now - startedAt.getTime()) / 1000))
}

/** The running time, second by second. */
export function Elapsed({
  className,
  label,
  startedAt,
}: Readonly<{
  className?: string
  label: string
  startedAt: Date
}>): ReactElement {
  return (
    <span
      aria-label={label}
      className={cn('whitespace-nowrap tabular-nums', className)}
      data-slot="timesheet-elapsed"
      role="timer"
    >
      {formatElapsed(useElapsedSeconds(startedAt))}
    </span>
  )
}
