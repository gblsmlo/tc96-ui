import { describe, expect, test } from 'bun:test'
import {
  addCalendarDays,
  type CalendarDate,
  calendarDateKey,
  calendarRange,
} from '@tc96/core/helpers/calendar-date'
import {
  CALENDAR_SKELETON_SNAP_MINUTES,
  CALENDAR_SKELETON_WINDOW,
  calendarSkeletonBlocks,
  calendarSkeletonDays,
} from './calendar-skeleton'

const FIRST_DAY: CalendarDate = { day: 1, month: 1, year: 2026 }
const DAYS = 3 * 366

const everyDay = Array.from({ length: DAYS }, (_, index) =>
  addCalendarDays(FIRST_DAY, index),
)

const weeksOf = (weekStartsOn: 0 | 1) =>
  Array.from({ length: Math.floor(DAYS / 7) }, (_, index) =>
    calendarRange(addCalendarDays(FIRST_DAY, index * 7), 'week', weekStartsOn),
  )

const total = (blocksByDay: ReturnType<typeof calendarSkeletonBlocks>) =>
  [...blocksByDay.values()].reduce((sum, blocks) => sum + blocks.length, 0)

describe('calendarSkeletonBlocks', () => {
  test('gives the same blocks for the same days, whatever the range object', () => {
    const week = calendarRange({ day: 14, month: 10, year: 2026 }, 'week', 0)
    const sameWeek = week.map((date) => ({ ...date }))

    expect(calendarSkeletonBlocks(sameWeek)).toEqual(
      calendarSkeletonBlocks(week),
    )
  })

  test('keeps a day in its window, snapped, apart and with 0 to 3 blocks', () => {
    const { endMinutes, startMinutes } = CALENDAR_SKELETON_WINDOW

    for (const week of weeksOf(0)) {
      for (const blocks of calendarSkeletonBlocks(week).values()) {
        expect(blocks.length).toBeLessThanOrEqual(3)

        for (const [index, block] of blocks.entries()) {
          expect(block.startMinutes).toBeGreaterThanOrEqual(startMinutes)
          expect(block.endMinutes).toBeLessThanOrEqual(endMinutes)
          expect(block.endMinutes).toBeGreaterThan(block.startMinutes)
          expect(block.startMinutes % CALENDAR_SKELETON_SNAP_MINUTES).toBe(0)
          expect(block.endMinutes % CALENDAR_SKELETON_SNAP_MINUTES).toBe(0)

          const next = blocks[index + 1]
          if (next) expect(next.startMinutes).toBeGreaterThan(block.endMinutes)
        }
      }
    }
  })

  test('never leaves a week or a single day empty', () => {
    for (const week of [...weeksOf(0), ...weeksOf(1)])
      expect(total(calendarSkeletonBlocks(week))).toBeGreaterThan(0)

    for (const day of everyDay)
      expect(total(calendarSkeletonBlocks([day]))).toBeGreaterThan(0)
  })

  test('varies the count and the place of the blocks from day to day', () => {
    const arrangements = new Set(
      weeksOf(0).map((week) =>
        JSON.stringify([...calendarSkeletonBlocks(week).values()]),
      ),
    )
    const counts = new Set(
      weeksOf(0).flatMap((week) =>
        [...calendarSkeletonBlocks(week).values()].map(
          (blocks) => blocks.length,
        ),
      ),
    )
    const starts = new Set(
      weeksOf(0).flatMap((week) =>
        [...calendarSkeletonBlocks(week).values()].flatMap((blocks) =>
          blocks.map((block) => block.startMinutes),
        ),
      ),
    )

    expect(arrangements.size).toBe(weeksOf(0).length)
    expect(counts).toEqual(new Set([0, 1, 2, 3]))
    expect(starts.size).toBeGreaterThan(10)
  })
})

describe('calendarSkeletonDays', () => {
  const october = calendarRange({ day: 14, month: 10, year: 2026 }, 'month', 0)

  test('picks the same days for the same month', () => {
    expect(
      calendarSkeletonDays(
        october.map((date) => ({ ...date })),
        3,
      ),
    ).toEqual(calendarSkeletonDays(october, 3))
  })

  test('picks as many distinct days of the range as asked', () => {
    const keys = new Set(october.map(calendarDateKey))
    const days = calendarSkeletonDays(october, 3)

    expect(days.size).toBe(3)
    for (const key of days) expect(keys.has(key)).toBe(true)
    expect(calendarSkeletonDays(october, 0).size).toBe(0)
  })

  test('keeps to the given month', () => {
    const days = calendarSkeletonDays(october, 5, 10)

    expect(days.size).toBe(5)
    for (const key of days) expect(key.slice(5, 7)).toBe('10')
  })

  test('does not always pick the first cells', () => {
    const months = Array.from({ length: 12 }, (_, index) =>
      calendarRange({ day: 1, month: index + 1, year: 2026 }, 'month', 0),
    )
    const picksTheFirstCells = (range: CalendarDate[]) => {
      const days = calendarSkeletonDays(range, 3)
      return range.slice(0, 3).every((date) => days.has(calendarDateKey(date)))
    }

    expect(months.every(picksTheFirstCells)).toBe(false)
    expect(
      new Set(
        months.map((range) =>
          [...calendarSkeletonDays(range, 3)]
            .map((key) => key.slice(-2))
            .join(),
        ),
      ).size,
    ).toBeGreaterThan(1)
  })
})
