import { calendarDateKey } from '@tc96/core/helpers/calendar-date'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'
import type { PersonPropertyOption } from '@tc96/patterns'
import { avatarUrl } from '../../../test-utils/avatar-url.ts'
import {
  people,
  priorityOptions,
  statusOptions,
  type Task,
  TIME_ZONE,
} from './tasks'

export type TaskChange = Partial<Omit<Task, 'id'>>
export type UpdateTask = (id: string, change: TaskChange) => void

export const personOptions: readonly PersonPropertyOption[] = people.map(
  (person) => ({
    fallback: person.initials,
    imageUrl: avatarUrl(person.name),
    label: person.name,
    value: person.id,
  }),
)

export const dayKey = (iso: string) =>
  calendarDateKey(toZonedDateTime(new Date(iso), TIME_ZONE).date)

export const dueOf = (task: Task) => task.end ?? task.start

const rankIn = (options: readonly { value: string }[], value: string) =>
  options.findIndex((option) => option.value === value)

export const compareStatus = (a: Task, b: Task) =>
  rankIn(statusOptions, a.status) - rankIn(statusOptions, b.status)

export const comparePriority = (a: Task, b: Task) =>
  rankIn(priorityOptions, a.priority) - rankIn(priorityOptions, b.priority)

export const moveDue = (task: Task, picked: string): TaskChange => {
  const delta =
    Date.parse(`${dayKey(picked)}T00:00:00Z`) -
    Date.parse(`${dayKey(dueOf(task))}T00:00:00Z`)
  const shift = (iso: string) => new Date(Date.parse(iso) + delta).toISOString()

  return { end: task.end ? shift(task.end) : null, start: shift(task.start) }
}
