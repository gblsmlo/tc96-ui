import {
  type CalendarDate,
  isSameCalendarDate,
} from '@tc96/core/helpers/calendar-date'

export const DEFAULT_INITIAL_SCROLL_HOUR = 7

const HOURS_BEFORE_NOW = 1

/** The hour at the top of the time grid when it opens, as a fraction of the day's hours. */
export function initialScrollHourOf(
  initialScroll: number | 'now',
  range: readonly CalendarDate[],
  now: { readonly date: CalendarDate; readonly minutes: number },
): number {
  if (initialScroll !== 'now') return initialScroll
  if (!range.some((date) => isSameCalendarDate(date, now.date)))
    return DEFAULT_INITIAL_SCROLL_HOUR

  return Math.max(0, now.minutes / 60 - HOURS_BEFORE_NOW)
}
