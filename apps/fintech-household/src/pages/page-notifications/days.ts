import { addDays } from '../../domain/days.ts'
import { dayOfInstant, formatShortDay } from '../../domain/format.ts'
import type { Day, Notification } from '../../domain/types.ts'

const headingOf = (day: Day, today: Day) => {
  if (day === today) return 'Hoje'
  return day === addDays(today, -1) ? 'Ontem' : formatShortDay(day)
}

/** The notifications of each day, keeping their order, newest first. */
export function byDay(notifications: readonly Notification[], today: Day) {
  const days = new Map<Day, Notification[]>()
  for (const notification of notifications) {
    const day = dayOfInstant(notification.createdAt)
    days.set(day, [...(days.get(day) ?? []), notification])
  }
  return [...days].map(([day, items]) => ({
    day,
    heading: headingOf(day, today),
    items,
  }))
}
