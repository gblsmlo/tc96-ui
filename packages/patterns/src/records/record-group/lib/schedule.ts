import {
  calendarDateFromDate,
  calendarDateKey,
  calendarDateToDate,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import {
  emptyScheduleValue,
  type ScheduleValue,
} from '../../../properties/display/schedule/schedule-value'
import type { RecordGroupScheduleValue } from './record-group-schema'

export function toScheduleValue(
  value: RecordGroupScheduleValue | null | undefined,
): ScheduleValue {
  const day = value?.day ? parseCalendarDateKey(value.day) : null

  return {
    ...emptyScheduleValue,
    allDay: value?.allDay ?? !value?.startTime,
    endTime: value?.endTime ?? '',
    from: day ? calendarDateToDate(day) : null,
    startTime: value?.startTime ?? '',
  }
}

export function fromScheduleValue(
  next: ScheduleValue,
): RecordGroupScheduleValue | null {
  if (!next.from) return null
  const day = calendarDateKey(calendarDateFromDate(next.from))

  return next.allDay
    ? { allDay: true, day }
    : {
        allDay: false,
        day,
        endTime: next.endTime || undefined,
        startTime: next.startTime || undefined,
      }
}
