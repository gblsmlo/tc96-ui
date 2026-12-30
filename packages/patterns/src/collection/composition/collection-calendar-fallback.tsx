'use client'

import {
  calendarDateKey,
  calendarRange,
  isSameCalendarDate,
} from '@tc96/core/helpers/calendar-date'
import { resolveTimeZone } from '@tc96/core/helpers/date'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'
import { CalendarItemSkeleton } from '../../calendar-view/components/calendar-item-skeleton'
import {
  CalendarMonthDayCellFrame,
  CalendarMonthGridFrame,
} from '../../calendar-view/components/calendar-month-grid-frame'
import {
  CalendarAllDayCellFrame,
  CalendarDayColumnFrame,
  CalendarNowLine,
  CalendarSkeletonBlocks,
  CalendarTimeGridFrame,
} from '../../calendar-view/components/calendar-time-grid-frame'
import type { CalendarViewProps } from '../../calendar-view/composition/calendar-view/calendar-view'
import { useNow } from '../../calendar-view/hooks/use-now'
import {
  CALENDAR_HOUR_LABELS,
  CALENDAR_VIEW_CLASS,
  calendarDayNumberLabels,
  createCalendarLabelFormatters,
  DEFAULT_CALENDAR_LOCALE,
  DEFAULT_CALENDAR_WEEK_STARTS_ON,
} from '../../calendar-view/lib/calendar-frame'
import {
  calendarSkeletonBlocks,
  calendarSkeletonDays,
  DEFAULT_CALENDAR_LOADING_COUNT,
} from '../../calendar-view/lib/calendar-skeleton'

const labelProp = (label: string | undefined) => (label ? { label } : {})

export type FallbackCalendarProps<TRecord> = Pick<
  CalendarViewProps<TRecord>,
  | 'anchor'
  | 'labels'
  | 'loadingCount'
  | 'loadingLabel'
  | 'locale'
  | 'mode'
  | 'now'
  | 'timeZone'
  | 'weekStartsOn'
>

/** The loading calendar: its time or month grid with seeded skeleton cards, through the frames it shares with the view. */
export function CalendarFallback<TRecord>({
  calendar,
  label,
}: Readonly<{
  calendar: FallbackCalendarProps<TRecord> | undefined
  label: string | undefined
}>) {
  const now = useNow(calendar?.now)
  const timeZone = calendar?.timeZone ?? resolveTimeZone()
  const mode = calendar?.mode ?? 'week'
  const anchorDate = toZonedDateTime(calendar?.anchor ?? now, timeZone).date
  const zonedNow = toZonedDateTime(now, timeZone)
  const range = calendarRange(
    anchorDate,
    mode,
    calendar?.weekStartsOn ?? DEFAULT_CALENDAR_WEEK_STARTS_ON,
  )
  const labels = createCalendarLabelFormatters(
    calendar?.locale ?? DEFAULT_CALENDAR_LOCALE,
    timeZone,
  )

  if (mode === 'month') {
    const skeletonDays = calendarSkeletonDays(
      range,
      calendar?.loadingCount ?? DEFAULT_CALENDAR_LOADING_COUNT,
      anchorDate.month,
    )

    return (
      <div
        aria-busy="true"
        className={CALENDAR_VIEW_CLASS}
        data-calendar-mode={mode}
        data-layout="calendar"
        data-slot="collection-layout-fallback"
      >
        <CalendarMonthGridFrame
          gridLabel={labels.monthTitle(anchorDate)}
          range={range}
          renderDay={(date) => (
            <CalendarMonthDayCellFrame
              date={date}
              isOutsideMonth={date.month !== anchorDate.month}
              isToday={isSameCalendarDate(date, zonedNow.date)}
              key={calendarDateKey(date)}
            >
              {skeletonDays.has(calendarDateKey(date)) ? (
                <CalendarItemSkeleton {...labelProp(label)} />
              ) : null}
            </CalendarMonthDayCellFrame>
          )}
          weekdayLabels={range.slice(0, 7).map(labels.weekdayShort)}
        />
      </div>
    )
  }

  const blocksByDay = calendarSkeletonBlocks(range)

  return (
    <div
      aria-busy="true"
      className={CALENDAR_VIEW_CLASS}
      data-calendar-mode={mode}
      data-layout="calendar"
      data-slot="collection-layout-fallback"
    >
      <CalendarTimeGridFrame
        allDayLabel={calendar?.labels?.allDay}
        dayNumberLabels={calendarDayNumberLabels(range, labels)}
        gridLabel={labels.rangeTitle(range)}
        hourLabels={CALENDAR_HOUR_LABELS}
        range={range}
        renderAllDayCell={(date) => (
          <CalendarAllDayCellFrame date={date} key={calendarDateKey(date)} />
        )}
        renderDayColumn={(date) => {
          const isToday = isSameCalendarDate(date, zonedNow.date)

          return (
            <CalendarDayColumnFrame
              date={date}
              headingLabel={labels.fullDate(date)}
              isToday={isToday}
              key={calendarDateKey(date)}
            >
              <CalendarSkeletonBlocks
                blocks={blocksByDay.get(calendarDateKey(date)) ?? []}
                {...labelProp(label)}
              />
              {isToday ? <CalendarNowLine minutes={zonedNow.minutes} /> : null}
            </CalendarDayColumnFrame>
          )
        }}
        timeZoneLabel={labels.timeZoneLabel(now)}
        today={zonedNow.date}
      />
    </div>
  )
}
