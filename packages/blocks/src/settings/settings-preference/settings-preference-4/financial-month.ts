import {
  addCalendarDays,
  type CalendarDate,
} from '@tc96/core/helpers/calendar-date'
import { clampMonthStartDay } from '../../shared/month-start-day'

/** The first and the last day of a financial month. */
export interface FinancialMonth {
  end: CalendarDate
  start: CalendarDate
}

/**
 * The financial month that holds a day: it runs from the start day to the day
 * before the start day of the next month, and takes the name of the month
 * where it begins.
 *
 * @param day - Any day of the financial month.
 * @param startDay - The day the financial month starts, from 1 to 28.
 */
export function financialMonthOf(
  day: CalendarDate,
  startDay: number,
): FinancialMonth {
  const first = clampMonthStartDay(startDay)
  const months = day.year * 12 + (day.month - 1) - (day.day < first ? 1 : 0)
  const at = (index: number): CalendarDate => ({
    day: first,
    month: (index % 12) + 1,
    year: Math.floor(index / 12),
  })

  return { end: addCalendarDays(at(months + 1), -1), start: at(months) }
}
