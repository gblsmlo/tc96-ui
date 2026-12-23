import type { Day, Month } from './types.ts'

const dayMs = 86_400_000

const timeOf = (day: Day) => Date.parse(`${day}T00:00:00Z`)

const dayAt = (time: number): Day => new Date(time).toISOString().slice(0, 10)

const pad = (value: number) => String(value).padStart(2, '0')

export const addDays = (day: Day, count: number): Day =>
  dayAt(timeOf(day) + count * dayMs)

const monthIndex = (month: Month) => {
  const [year = 0, number = 1] = month.split('-').map(Number)
  return year * 12 + number - 1
}

export const addMonths = (month: Month, count: number): Month => {
  const index = monthIndex(month) + count
  return `${Math.floor(index / 12)}-${pad((index % 12) + 1)}`
}

export const monthsBetween = (from: Month, to: Month): number =>
  monthIndex(to) - monthIndex(from)

export const monthOf = (day: Day): Month => day.slice(0, 7)

export const dayNumberOf = (day: Day): number => Number(day.slice(8))

export const dayOfMonth = (month: Month, dayNumber: number): Day =>
  `${month}-${pad(dayNumber)}`

/** The same day `count` months later, or the last day of a month that is too short. */
export const sameDayNextMonth = (day: Day, count: number): Day => {
  const month = addMonths(monthOf(day), count)
  const last = addDays(dayOfMonth(addMonths(month, 1), 1), -1)
  return dayOfMonth(month, Math.min(dayNumberOf(day), dayNumberOf(last)))
}

const weekdayOf = (day: Day) => new Date(timeOf(day)).getUTCDay()

export const isWeekend = (day: Day): boolean => weekdayOf(day) % 6 === 0

export const mondayAfterWeekend = (day: Day): Day =>
  isWeekend(day) ? addDays(day, weekdayOf(day) === 6 ? 2 : 1) : day
