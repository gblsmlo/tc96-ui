import { expect, test } from 'bun:test'
import { findInSource, withoutExceptions } from './check-dates'

const rules = (source: string) =>
  findInSource('fixture.ts', source).map(({ rule }) => rule)

test('a date formatter built outside the helpers fails', () => {
  expect(rules("const time = new Intl.DateTimeFormat('en-US')")).toEqual([
    'Intl.DateTimeFormat is built only in formatDate from @tc96/core/helpers/date',
  ])
})

test('a relative time formatter built outside the helpers fails', () => {
  expect(rules("const ago = new Intl.RelativeTimeFormat('en-US')")).toEqual([
    'Intl.RelativeTimeFormat is built only in formatDate from @tc96/core/helpers/date',
  ])
})

test('a formatter called without new fails too', () => {
  expect(rules("Intl.DateTimeFormat('en-US').format(date)")).toHaveLength(1)
})

test('the locale date and time methods fail', () => {
  expect(rules('date.toLocaleDateString(); date.toLocaleTimeString()')).toEqual(
    [
      'toLocaleDateString is replaced by formatDate from @tc96/core/helpers/date',
      'toLocaleTimeString is replaced by formatDate from @tc96/core/helpers/date',
    ],
  )
})

test('a removed helper name fails', () => {
  expect(rules('formatShortDate(date, locale)')).toEqual([
    'formatShortDate is replaced by formatDate from @tc96/core/helpers/date',
  ])
})

test('numbers, collators and the date helpers pass', () => {
  expect(
    rules(
      "price.toLocaleString('en-US'); new Intl.NumberFormat('en-US'); new Intl.Collator('en'); formatDate(date, 'day')",
    ),
  ).toEqual([])
})

test('an exception for the file and rule removes the violation', () => {
  const found = findInSource('fixture.ts', "new Intl.DateTimeFormat('en-US')")
  expect(
    withoutExceptions(found, [
      { file: 'fixture.ts', match: 'Intl.DateTimeFormat', reason: 'test' },
    ]),
  ).toEqual([])
})
