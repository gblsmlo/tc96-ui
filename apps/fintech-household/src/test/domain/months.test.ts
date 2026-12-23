import { expect, test } from 'vitest'
import {
  addDays,
  addMonths,
  isWeekend,
  mondayAfterWeekend,
  monthsBetween,
  sameDayNextMonth,
} from '../../domain/days.ts'
import {
  formatCents,
  formatDay,
  formatInstant,
  formatMonth,
  formatRange,
} from '../../domain/format.ts'
import {
  financialMonth,
  financialMonthOf,
  inMonth,
  startDayOf,
} from '../../domain/months.ts'

test('days and months cross the year in both directions', () => {
  expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
  expect(addDays('2027-01-01', -1)).toBe('2026-12-31')
  expect(addMonths('2026-12', 1)).toBe('2027-01')
  expect(addMonths('2026-01', -1)).toBe('2025-12')
  expect(addMonths('2026-11', 14)).toBe('2028-01')
  expect(monthsBetween('2026-11', '2027-02')).toBe(3)
})

test('the same day of a shorter month is its last day', () => {
  expect(sameDayNextMonth('2027-01-31', 1)).toBe('2027-02-28')
  expect(sameDayNextMonth('2028-01-31', 1)).toBe('2028-02-29')
  expect(sameDayNextMonth('2027-01-31', 2)).toBe('2027-03-31')
  expect(sameDayNextMonth('2026-12-10', 1)).toBe('2027-01-10')
})

test('a weekend moves to Monday, and a weekday stays', () => {
  expect(isWeekend('2026-12-12')).toBe(true)
  expect(isWeekend('2026-12-14')).toBe(false)
  expect(mondayAfterWeekend('2026-12-12')).toBe('2026-12-14')
  expect(mondayAfterWeekend('2026-12-13')).toBe('2026-12-14')
  expect(mondayAfterWeekend('2026-12-11')).toBe('2026-12-11')
})

test('AC-10: a month runs from its start day to the day before the next start', () => {
  expect(financialMonth('2026-12', 5)).toEqual({
    end: '2027-01-04',
    month: '2026-12',
    start: '2026-12-05',
  })
  expect(financialMonth('2027-02', 1).end).toBe('2027-02-28')
  expect(financialMonth('2027-01', 28).end).toBe('2027-02-27')
  expect(financialMonth('2027-02', 28)).toEqual({
    end: '2027-03-27',
    month: '2027-02',
    start: '2027-02-28',
  })
})

test('AC-10: a day before the start belongs to the month that began before it', () => {
  expect(financialMonthOf('2026-12-04', 5).month).toBe('2026-11')
  expect(financialMonthOf('2026-12-05', 5).month).toBe('2026-12')
  expect(financialMonthOf('2027-01-04', 5).month).toBe('2026-12')
  expect(financialMonthOf('2026-12-01', 1).month).toBe('2026-12')
})

test('AC-10: both ends of the month are inside it', () => {
  const month = financialMonth('2026-12', 5)
  expect(inMonth('2026-12-04', month)).toBe(false)
  expect(inMonth('2026-12-05', month)).toBe(true)
  expect(inMonth('2027-01-04', month)).toBe(true)
  expect(inMonth('2027-01-05', month)).toBe(false)
})

test('AC-16: the home has its own start day, a separate workspace follows the person', () => {
  const person = { monthStartDay: 5 }
  expect(startDayOf({ kind: 'home', monthStartDay: 10 }, person)).toBe(10)
  expect(startDayOf({ kind: 'separate', monthStartDay: null }, person)).toBe(5)
})

test('money, days and months are written in Portuguese', () => {
  expect(formatCents(123_456).replace(/\s/g, ' ')).toBe('R$ 1.234,56')
  expect(formatDay('2026-12-23')).toBe('23/12/2026')
  expect(formatMonth('2026-03')).toBe('Março de 2026')
  expect(formatRange(financialMonth('2026-12', 5))).toBe(
    '5 de dez. a 4 de jan.',
  )
})

test('an instant is named by its day in São Paulo', () => {
  expect(formatInstant('2026-12-23T11:00:00.000Z', '2026-12-23')).toBe(
    'Hoje, 08:00',
  )
  expect(formatInstant('2026-12-23T01:30:00.000Z', '2026-12-23')).toBe(
    'Ontem, 22:30',
  )
  expect(formatInstant('2026-12-18T12:00:00.000Z', '2026-12-23')).toBe(
    '18 de dez., 09:00',
  )
})
