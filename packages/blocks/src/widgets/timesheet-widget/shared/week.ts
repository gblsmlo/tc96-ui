import {
  addCalendarDays,
  type CalendarDate,
  calendarDateKey,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import type { TimesheetProject } from './types'

/** One day of the week on screen. */
export interface TimesheetDay {
  date: CalendarDate
  key: string
}

/** The seven days that start at `weekStart`; none when it is not a date. */
export function daysOfWeek(weekStart: string): readonly TimesheetDay[] {
  const first = parseCalendarDateKey(weekStart)
  if (!first) return []
  return Array.from({ length: 7 }, (_, index) => {
    const date = addCalendarDays(first, index)
    return { date, key: calendarDateKey(date) }
  })
}

/** The projects by id, each with its color. */
export function projectsById(
  projects: readonly TimesheetProject[],
): ReadonlyMap<string, Required<TimesheetProject>> {
  return new Map(
    projects.map((project, index) => [
      project.id,
      {
        ...project,
        color: project.color ?? `var(--chart-${(index % 5) + 1})`,
      },
    ]),
  )
}
