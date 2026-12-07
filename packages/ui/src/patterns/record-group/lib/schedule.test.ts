import { describe, expect, test } from 'bun:test'
import { fromScheduleValue, toScheduleValue } from './schedule'

describe('toScheduleValue', () => {
  test('reads the day as a local day with its times', () => {
    const value = toScheduleValue({
      day: '2026-11-30',
      endTime: '01:00',
      startTime: '00:00',
    })

    expect(value.from).toEqual(new Date(2026, 10, 30))
    expect(value.allDay).toBe(false)
    expect(value.startTime).toBe('00:00')
    expect(value.endTime).toBe('01:00')
    expect(value.frequency).toBeNull()
    expect(value.reminders).toEqual([])
  })

  test('is all day without a start time', () => {
    expect(toScheduleValue({ day: '2026-11-30' }).allDay).toBe(true)
  })

  test('has no day without a value', () => {
    expect(toScheduleValue(null).from).toBeNull()
  })
})

describe('fromScheduleValue', () => {
  test('round trips a day with times', () => {
    const value = {
      allDay: false,
      day: '2026-11-30',
      endTime: '01:00',
      startTime: '00:00',
    }

    expect(fromScheduleValue(toScheduleValue(value))).toEqual(value)
  })

  test('drops the times of an all day schedule', () => {
    expect(
      fromScheduleValue({
        ...toScheduleValue({ day: '2026-11-30', startTime: '09:00' }),
        allDay: true,
      }),
    ).toEqual({ allDay: true, day: '2026-11-30' })
  })

  test('is null without a day', () => {
    expect(fromScheduleValue(toScheduleValue(null))).toBeNull()
  })
})
