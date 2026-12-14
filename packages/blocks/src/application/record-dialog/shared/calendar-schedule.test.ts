import { describe, expect, test } from 'bun:test'
import {
  recordDialogCalendarEventWindow,
  recordDialogCalendarScheduleDay,
  recordDialogCalendarSlotFromCalendar,
  recordDialogCalendarSlotSchedule,
} from './calendar-schedule'

const day = { day: 14, month: 10, year: 2026 }
const timeZone = 'America/Sao_Paulo'

describe('recordDialogCalendarEventWindow', () => {
  test('turns the day and the times into ISO instants in the time zone', () => {
    expect(
      recordDialogCalendarEventWindow({
        allDay: false,
        day,
        end: '10:00',
        start: '09:00',
        timeZone,
      }),
    ).toEqual({
      end: '2026-10-14T13:00:00.000Z',
      start: '2026-10-14T12:00:00.000Z',
    })
  })

  test('an all-day event runs from midnight to the next midnight', () => {
    expect(
      recordDialogCalendarEventWindow({
        allDay: true,
        day,
        end: '',
        start: '',
        timeZone,
      }),
    ).toEqual({
      end: '2026-10-15T03:00:00.000Z',
      start: '2026-10-14T03:00:00.000Z',
    })
  })

  test('a missing time leaves its end of the window empty', () => {
    expect(
      recordDialogCalendarEventWindow({
        allDay: false,
        day,
        end: '',
        start: '09:00',
        timeZone,
      }),
    ).toEqual({ end: null, start: '2026-10-14T12:00:00.000Z' })
  })

  test('without a day there is no window', () => {
    expect(
      recordDialogCalendarEventWindow({
        allDay: false,
        day: null,
        end: '10:00',
        start: '09:00',
        timeZone,
      }),
    ).toEqual({ end: null, start: null })
  })

  test('an end before the start keeps the order the person typed', () => {
    const window = recordDialogCalendarEventWindow({
      allDay: false,
      day,
      end: '08:00',
      start: '09:00',
      timeZone,
    })
    expect((window.end ?? '') < (window.start ?? '')).toBe(true)
  })
})

describe('calendar slot', () => {
  test('a calendar slot keeps its day and caps the end at 23:59', () => {
    expect(
      recordDialogCalendarSlotFromCalendar({
        day,
        endMinutes: 1500,
        startMinutes: 540,
      }),
    ).toEqual({
      date: '2026-10-14T12:00:00.000Z',
      end: '23:59',
      start: '09:00',
    })
  })

  test('a slot opens on its own day and times with a 30 minute reminder', () => {
    const schedule = recordDialogCalendarSlotSchedule({
      date: '2026-10-14T12:00:00.000Z',
      end: '10:00',
      start: '09:00',
    })
    expect(recordDialogCalendarScheduleDay(schedule)).toEqual(day)
    expect(schedule).toMatchObject({
      allDay: false,
      endTime: '10:00',
      frequency: null,
      reminders: ['30'],
      startTime: '09:00',
      until: null,
    })
  })
})
