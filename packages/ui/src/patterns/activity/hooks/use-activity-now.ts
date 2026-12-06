'use client'

import { useEffect, useState } from 'react'

const minuteMs = 60_000

export function useActivityNow(now: Date | undefined): Date {
  const [, setTick] = useState(0)
  const controlled = now !== undefined

  useEffect(() => {
    if (controlled) return
    const id = setInterval(() => setTick((tick) => tick + 1), minuteMs)
    return () => clearInterval(id)
  }, [controlled])

  return now ?? new Date()
}
