import { calendarDateKey } from '@tc96/core/helpers/calendar-date'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'
import type { PersonPropertyOption } from '@tc96/patterns'
import { people, type Task, TIME_ZONE } from './tasks'

export type TaskChange = Partial<Omit<Task, 'id'>>
export type UpdateTask = (id: string, change: TaskChange) => void

export const personOptions: readonly PersonPropertyOption[] = people.map(
  (person) => ({
    fallback: person.initials,
    label: person.name,
    value: person.id,
  }),
)

export const dayKey = (iso: string) =>
  calendarDateKey(toZonedDateTime(new Date(iso), TIME_ZONE).date)

export const dueOf = (task: Task) => task.end ?? task.start

export const moveDue = (task: Task, picked: string): TaskChange => {
  const delta =
    Date.parse(`${dayKey(picked)}T00:00:00Z`) -
    Date.parse(`${dayKey(dueOf(task))}T00:00:00Z`)
  const shift = (iso: string) => new Date(Date.parse(iso) + delta).toISOString()

  return { end: task.end ? shift(task.end) : null, start: shift(task.start) }
}
