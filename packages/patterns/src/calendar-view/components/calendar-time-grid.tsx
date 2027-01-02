'use client'

import {
  calendarDateKey,
  isSameCalendarDate,
} from '@tc96/core/helpers/calendar-date'
import type { ReactNode } from 'react'
import { useMemo } from 'react'
import {
  type CalendarItemSegment,
  hasCalendarSegments,
  type TimeGridLane,
} from '../lib/calendar-layout'
import {
  type CalendarSkeletonBlock,
  calendarSkeletonBlocks,
} from '../lib/calendar-skeleton'
import { DEFAULT_INITIAL_SCROLL_HOUR } from '../lib/initial-scroll'
import type { CalendarDate, CalendarSlot } from '../types'
import { CalendarAllDayCell } from './calendar-all-day-cell'
import { CalendarDayColumn } from './calendar-day-column'
import { CalendarTimeGridFrame } from './calendar-time-grid-frame'

const NO_BLOCKS: readonly CalendarSkeletonBlock[] = []

/** Props of `CalendarTimeGrid`. */
export interface CalendarTimeGridProps<TRecord> {
  /** Name of the all-day strip. Defaults to `All day`. */
  allDayLabel?: string
  /** All-day segments grouped by day key (`calendarDateKey`). */
  allDaySegmentsByDay: ReadonlyMap<string, CalendarItemSegment<TRecord>[]>
  /** Screen-reader heading of a day column. */
  columnHeadingOf: (date: CalendarDate) => string
  /** Visible weekday and day number of each day in `range`, by index. */
  dayNumberLabels: readonly { label: string; weekday: string }[]
  /** Whether items can be dropped on the strip and columns. */
  dropEnabled: boolean
  /** Screen-reader heading of the grid. */
  gridLabel: string
  /** Label of each of the 24 hours, from midnight. */
  hourLabels: readonly string[]
  /** Hour at the top of the grid when it opens, such as `9.5`. Read once. Defaults to 7. */
  initialScrollHour?: number
  /** Lane layout of overlapping timed segments, by day key then record key. */
  lanesByDay: ReadonlyMap<string, ReadonlyMap<string, TimeGridLane>>
  /** Shows skeleton cards across the day columns only when no day has a segment; the segments it already has stay on screen. */
  loading: boolean
  /** Accessible name of the skeletons. */
  loadingLabel?: string
  /** Minutes since midnight of the current instant, for the "now" line; `null` hides it. */
  nowMinutes: number | null
  /** Called when a bare column is clicked; without it slots are not selectable. */
  onSlotSelect?: (slot: CalendarSlot) => void
  /** Days to render, one column each. */
  range: readonly CalendarDate[]
  /** Renders an all-day segment. */
  renderAllDaySegment: (segment: CalendarItemSegment<TRecord>) => ReactNode
  /** Renders a timed segment. */
  renderSegment: (segment: CalendarItemSegment<TRecord>) => ReactNode
  /** Minutes a selected slot snaps to. */
  snapMinutes: number
  /** Timed segments grouped by day key (`calendarDateKey`). */
  timedSegmentsByDay: ReadonlyMap<string, CalendarItemSegment<TRecord>[]>
  /** Label of the time zone in the header corner. */
  timeZoneLabel: string
  /** Day highlighted as today. */
  today: CalendarDate
}

/** Day or week time grid: day headers, an all-day strip and 24 hour rows. Opens scrolled to `initialScrollHour`. */
export function CalendarTimeGrid<TRecord>({
  allDayLabel,
  allDaySegmentsByDay,
  columnHeadingOf,
  dayNumberLabels,
  dropEnabled,
  gridLabel,
  hourLabels,
  initialScrollHour = DEFAULT_INITIAL_SCROLL_HOUR,
  lanesByDay,
  loading,
  loadingLabel,
  nowMinutes,
  onSlotSelect,
  range,
  renderAllDaySegment,
  renderSegment,
  snapMinutes,
  timedSegmentsByDay,
  timeZoneLabel,
  today,
}: CalendarTimeGridProps<TRecord>) {
  const showSkeletons =
    loading &&
    !hasCalendarSegments(allDaySegmentsByDay) &&
    !hasCalendarSegments(timedSegmentsByDay)
  const skeletonBlocks = useMemo(
    () => (showSkeletons ? calendarSkeletonBlocks(range) : null),
    [range, showSkeletons],
  )

  return (
    <CalendarTimeGridFrame
      allDayLabel={allDayLabel}
      dayNumberLabels={dayNumberLabels}
      gridLabel={gridLabel}
      hourLabels={hourLabels}
      initialScrollHour={initialScrollHour}
      range={range}
      renderAllDayCell={(date) => (
        <CalendarAllDayCell
          date={date}
          dropEnabled={dropEnabled}
          key={calendarDateKey(date)}
          renderSegment={renderAllDaySegment}
          segments={allDaySegmentsByDay.get(calendarDateKey(date)) ?? []}
        />
      )}
      renderDayColumn={(date) => (
        <CalendarDayColumn
          date={date}
          dropEnabled={dropEnabled}
          headingLabel={columnHeadingOf(date)}
          isToday={isSameCalendarDate(date, today)}
          key={calendarDateKey(date)}
          lanes={lanesByDay.get(calendarDateKey(date)) ?? new Map()}
          loading={showSkeletons}
          nowMinutes={nowMinutes}
          renderSegment={renderSegment}
          segments={timedSegmentsByDay.get(calendarDateKey(date)) ?? []}
          snapMinutes={snapMinutes}
          {...(skeletonBlocks
            ? {
                skeletonBlocks:
                  skeletonBlocks.get(calendarDateKey(date)) ?? NO_BLOCKS,
              }
            : {})}
          {...(loadingLabel ? { loadingLabel } : {})}
          {...(onSlotSelect ? { onSlotSelect } : {})}
        />
      )}
      timeZoneLabel={timeZoneLabel}
      today={today}
    />
  )
}
