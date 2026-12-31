'use client'

import {
  dayOffsetInTimeZone,
  formatDate,
  formatRelativeTime,
  parseIsoDate,
  resolveTimeZone,
} from '@tc96/core/helpers/date'
import { cn } from '@tc96/utils'
import { type ReactElement, useContext } from 'react'
import type { ActivityTimeProps } from '../../core'
import { useActivityNow } from '../../hooks/use-activity-now'
import { ActivityDayLabelContext } from '../../store/activity-title'
import { useLocaleTag } from '@tc96/primitives/lib/locale'

/** A `time` element with the instant as `dateTime` and the full date in `title`. On the same day as `now` it reads relative (`há 12 min`); on any other day it reads the time (`18:20`) inside a labeled `ActivityGroup`, which already shows the day, and the day with the time (`19 de jun., 14:30`) anywhere else. */
export function ActivityTime({
  at,
  className,
  locale: localeProp,
  now: nowProp,
  timeZone: timeZoneProp,
  ...props
}: Readonly<ActivityTimeProps>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const now = useActivityNow(nowProp)
  const dayShown = useContext(ActivityDayLabelContext)
  const instant = parseIsoDate(at)
  const timeZone = resolveTimeZone(timeZoneProp)
  const text = instant
    ? dayOffsetInTimeZone(now, instant, timeZone) === 0
      ? formatRelativeTime(instant, now, locale)
      : formatDate(instant, dayShown ? 'time' : 'dayTime', {
          locale,
          timeZone,
        })
    : at

  return (
    <time
      className={cn(
        'whitespace-nowrap text-muted-foreground text-xs tabular-nums',
        className,
      )}
      data-slot="activity-time"
      dateTime={at}
      title={
        instant
          ? formatDate(instant, 'dateTimeLong', { locale, timeZone })
          : undefined
      }
      {...props}
    >
      {text}
    </time>
  )
}
