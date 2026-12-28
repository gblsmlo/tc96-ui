import { describe, expect, spyOn, test } from 'bun:test'
import {
  addDays,
  addMonths,
  addYears,
  type dateFormats,
  dayOffsetInTimeZone,
  defaultDateLocale,
  defaultDateTimeZone,
  formatDate,
  formatDateRange,
  formatRelativeDay,
  formatRelativeTime,
  isValidDate,
  parseDateValue,
  parseDayOrInstant,
  parseIsoDate,
  serializeIsoDay,
} from './date'

describe('isValidDate', () => {
  test('accepts only dates with a valid time', () => {
    expect(isValidDate(new Date('2026-06-19T12:00:00Z'))).toBe(true)
    expect(isValidDate(new Date('banana'))).toBe(false)
    expect(isValidDate('2026-06-19')).toBe(false)
    expect(isValidDate(null)).toBe(false)
  })
})

describe('parseIsoDate', () => {
  test('parses ISO strings and rejects empty or invalid input', () => {
    expect(parseIsoDate('2026-06-19T12:00:00.000Z')?.toISOString()).toBe(
      '2026-06-19T12:00:00.000Z',
    )
    expect(parseIsoDate(null)).toBeNull()
    expect(parseIsoDate(undefined)).toBeNull()
    expect(parseIsoDate('')).toBeNull()
    expect(parseIsoDate('not-a-date')).toBeNull()
  })
})

describe('parseDateValue', () => {
  test('keeps a Date as it is', () => {
    const date = new Date(2026, 7, 4, 10)
    expect(parseDateValue(date)).toBe(date)
  })

  test('reads a date-only string as local midnight', () => {
    const date = parseDateValue('2026-08-04')
    expect(date.getFullYear()).toBe(2026)
    expect(date.getMonth()).toBe(7)
    expect(date.getDate()).toBe(4)
    expect(date.getHours()).toBe(0)
  })

  test('reads any other value through the Date constructor', () => {
    expect(parseDateValue('2026-08-04T03:00:00.000Z').toISOString()).toBe(
      '2026-08-04T03:00:00.000Z',
    )
    expect(isValidDate(parseDateValue('banana'))).toBe(false)
  })
})

describe('serializeIsoDay', () => {
  test('serializes the local day as noon UTC', () => {
    expect(serializeIsoDay(new Date(2026, 5, 19))).toBe(
      '2026-06-19T12:00:00.000Z',
    )
    expect(serializeIsoDay(new Date(2026, 5, 19, 23, 59))).toBe(
      '2026-06-19T12:00:00.000Z',
    )
  })
})

describe('defaults', () => {
  test('writes in English and shows instants in the viewer zone', () => {
    expect(defaultDateLocale).toBe('en-US')
    expect(defaultDateTimeZone).toBeUndefined()
  })
})

describe('formatDate', () => {
  const instant = new Date('2026-06-19T17:30:00.000Z')
  const zone = { timeZone: 'America/Sao_Paulo' }
  const expected: Record<
    keyof typeof dateFormats,
    [string | RegExp, string | RegExp]
  > = {
    date: ['Jun 19, 2026', '19 de jun. de 2026'],
    dateFull: ['Friday, June 19, 2026', 'sexta-feira, 19 de junho de 2026'],
    dateLong: ['June 19, 2026', '19 de junho de 2026'],
    dateNumeric: ['06/19/2026', '19/06/2026'],
    dateTimeLong: ['June 19, 2026 at 2:30 PM', '19 de junho de 2026 às 14:30'],
    dateTimeNumeric: ['06/19/2026, 2:30 PM', '19/06/2026, 14:30'],
    day: ['Jun 19', '19 de jun.'],
    dayFull: ['Friday, June 19', 'sexta-feira, 19 de junho'],
    dayLong: ['June 19', '19 de junho'],
    dayNumeric: ['06/19', '19/06'],
    dayTime: [/^Jun 19(?: at|,) 2:30 PM$/, '19 de jun., 14:30'],
    month: ['Jun 2026', 'jun. de 2026'],
    monthLong: ['June 2026', 'junho de 2026'],
    monthName: ['Jun', 'jun.'],
    time: ['2:30 PM', '14:30'],
    // Bun 1.5 prints the pt-BR short offset as "-3 GMT"; Node 26 and Bun 1.4 print "GMT-3"
    timeZoneOffset: ['GMT-3', /^(GMT-3|-3 GMT)$/],
    weekday: ['Fri', 'sex.'],
    weekdayDay: ['Fri, Jun 19', 'sex., 19 de jun.'],
    weekdayLong: ['Friday', 'sexta-feira'],
  }

  for (const [format, [english, portuguese]] of Object.entries(expected))
    test(`writes ${format} in each locale`, () => {
      const name = format as keyof typeof dateFormats
      const inEnglish = formatDate(instant, name, { ...zone, locale: 'en-US' })
      if (typeof english === 'string') expect(inEnglish).toBe(english)
      else expect(inEnglish).toMatch(english)
      const inPortuguese = formatDate(instant, name, {
        ...zone,
        locale: 'pt-BR',
      })
      if (typeof portuguese === 'string') expect(inPortuguese).toBe(portuguese)
      else expect(inPortuguese).toMatch(portuguese)
    })

  test('writes in English when no locale is given', () => {
    expect(formatDate(instant, 'day', zone)).toBe('Jun 19')
  })

  test('shows an instant in the given time zone', () => {
    const lateNight = new Date('2026-06-19T02:00:00.000Z')
    expect(
      formatDate(lateNight, 'day', { locale: 'en-US', timeZone: 'UTC' }),
    ).toBe('Jun 19')
    expect(formatDate(lateNight, 'day', { ...zone, locale: 'en-US' })).toBe(
      'Jun 18',
    )
  })

  test('never moves a calendar day, whatever the time zone', () => {
    const day = { day: 19, month: 6, year: 2026 }
    expect(
      formatDate(day, 'date', {
        locale: 'en-US',
        timeZone: 'Pacific/Honolulu',
      }),
    ).toBe('Jun 19, 2026')
    expect(
      formatDate(day, 'date', {
        locale: 'en-US',
        timeZone: 'Pacific/Kiritimati',
      }),
    ).toBe('Jun 19, 2026')
  })

  test('pads the hour only on a 24-hour clock', () => {
    const morning = new Date('2026-06-19T09:05:00.000Z')
    expect(
      formatDate(morning, 'time', { locale: 'pt-BR', timeZone: 'UTC' }),
    ).toBe('09:05')
    expect(
      formatDate(morning, 'time', { locale: 'en-US', timeZone: 'UTC' }),
    ).toBe('9:05 AM')
  })

  test('follows the hour cycle when one is given', () => {
    expect(formatDate(instant, 'time', { ...zone, hourCycle: 'h23' })).toBe(
      '14:30',
    )
  })
})

describe('formatDateRange', () => {
  test('joins the parts both ends share', () => {
    const from = { day: 19, month: 6, year: 2026 }
    const to = { day: 24, month: 6, year: 2026 }
    expect(formatDateRange(from, to, 'day', { locale: 'en-US' })).toBe(
      'Jun 19 – 24',
    )
    expect(formatDateRange(from, to, 'day', { locale: 'pt-BR' })).toBe(
      '19 – 24 de jun.',
    )
  })

  test('shows two instants in the given time zone', () => {
    expect(
      formatDateRange(
        new Date('2026-06-19T02:00:00.000Z'),
        new Date('2026-07-02T02:00:00.000Z'),
        'day',
        { locale: 'en-US', timeZone: 'America/Sao_Paulo' },
      ),
    ).toBe('Jun 18 – Jul 1')
  })

  test('writes plain spaces when the runtime puts thin ones around the dash', () => {
    const range = spyOn(
      Intl.DateTimeFormat.prototype,
      'formatRange',
    ).mockReturnValue('Jun 19\u2009–\u200924')
    const text = formatDateRange(
      { day: 19, month: 6, year: 2026 },
      { day: 24, month: 6, year: 2026 },
      'day',
    )
    range.mockRestore()

    expect(text).toBe('Jun 19 – 24')
  })
})

describe('formatRelativeTime', () => {
  const now = new Date('2026-06-19T12:00:00.000Z')
  const at = (minutes: number) => new Date(now.getTime() + minutes * 60_000)

  test('uses the largest whole unit up to days', () => {
    expect(formatRelativeTime(at(0), now, 'en-US')).toBe('now')
    expect(formatRelativeTime(at(-5), now, 'en-US')).toBe('5 minutes ago')
    expect(formatRelativeTime(at(-120), now, 'en-US')).toBe('2 hours ago')
    expect(formatRelativeTime(at(-3 * 24 * 60), now, 'en-US')).toBe(
      '3 days ago',
    )
    expect(formatRelativeTime(at(90), now, 'en-US')).toBe('in 2 hours')
  })

  test('writes in English when no locale is given', () => {
    expect(formatRelativeTime(new Date(now.getTime() - 300_000), now)).toBe(
      '5 minutes ago',
    )
  })

  test('writes in the given locale', () => {
    expect(formatRelativeTime(at(0), now, 'pt-BR')).toBe('agora')
    expect(formatRelativeTime(at(-5), now, 'pt-BR')).toBe('há 5 minutos')
  })
})

describe('parseDayOrInstant', () => {
  test('reads a date-only string as a calendar day', () => {
    expect(parseDayOrInstant('2026-08-04')).toEqual({
      day: 4,
      month: 8,
      year: 2026,
    })
  })

  test('reads other values as instants and rejects invalid ones', () => {
    expect(
      (parseDayOrInstant('2026-08-04T03:00:00.000Z') as Date).toISOString(),
    ).toBe('2026-08-04T03:00:00.000Z')
    expect(parseDayOrInstant(null)).toBeNull()
    expect(parseDayOrInstant('')).toBeNull()
    expect(parseDayOrInstant('banana')).toBeNull()
  })
})

describe('dayOffsetInTimeZone', () => {
  const now = new Date('2026-06-19T12:00:00.000Z')

  test('counts civil days between two instants in the zone', () => {
    expect(dayOffsetInTimeZone(now, now, 'UTC')).toBe(0)
    expect(
      dayOffsetInTimeZone(now, new Date('2026-06-20T00:30:00.000Z'), 'UTC'),
    ).toBe(1)
    expect(
      dayOffsetInTimeZone(now, new Date('2026-06-18T23:30:00.000Z'), 'UTC'),
    ).toBe(-1)
    expect(
      dayOffsetInTimeZone(now, new Date('2026-07-19T12:00:00.000Z'), 'UTC'),
    ).toBe(30)
  })

  test('follows the wall clock of the zone, not UTC', () => {
    const justAfterMidnightUtc = new Date('2026-06-20T01:00:00.000Z')
    expect(dayOffsetInTimeZone(now, justAfterMidnightUtc, 'UTC')).toBe(1)
    expect(
      dayOffsetInTimeZone(now, justAfterMidnightUtc, 'America/Sao_Paulo'),
    ).toBe(0)
  })
})

describe('formatRelativeDay', () => {
  test('names yesterday, today and tomorrow with a capital letter', () => {
    expect(formatRelativeDay(0, 'en-US')).toBe('Today')
    expect(formatRelativeDay(1, 'en-US')).toBe('Tomorrow')
    expect(formatRelativeDay(-1, 'en-US')).toBe('Yesterday')
    expect(formatRelativeDay(0, 'pt-BR')).toBe('Hoje')
    expect(formatRelativeDay(-1, 'pt-BR')).toBe('Ontem')
  })

  test('falls back to a counted phrase further away', () => {
    expect(formatRelativeDay(3, 'en-US')).toBe('In 3 days')
    expect(formatRelativeDay(-3, 'pt-BR')).toBe('Há 3 dias')
  })
})

describe('formatter reuse', () => {
  const date = new Date('2026-10-20T12:00:00.000Z')

  function countConstructions(
    constructorName: 'DateTimeFormat' | 'RelativeTimeFormat',
    run: () => void,
  ): number {
    const native = Reflect.get(Intl, constructorName)
    let count = 0
    Reflect.set(
      Intl,
      constructorName,
      new Proxy(native, {
        construct(target, args) {
          count++
          return Reflect.construct(target, args)
        },
      }),
    )
    try {
      run()
    } finally {
      Reflect.set(Intl, constructorName, native)
    }
    return count
  }

  test('builds one date formatter per format, locale, zone and cycle, plus one probe for a 24-hour clock', () => {
    const built = countConstructions('DateTimeFormat', () => {
      formatDate(date, 'day', { locale: 'en-GB', timeZone: 'Asia/Tokyo' })
      formatDate(date, 'day', { locale: 'en-GB', timeZone: 'Asia/Tokyo' })
      formatDate(date, 'day', { locale: 'en-GB', timeZone: 'Europe/Lisbon' })
      formatDate(date, 'day', { locale: 'en-GB' })
      formatDate(date, 'day', { locale: 'fr-FR', timeZone: 'Asia/Tokyo' })
      formatDate(date, 'date', { locale: 'en-GB', timeZone: 'Asia/Tokyo' })
      formatDate(date, 'time', { locale: 'en-GB', timeZone: 'Asia/Tokyo' })
      formatDate(date, 'time', {
        hourCycle: 'h12',
        locale: 'en-GB',
        timeZone: 'Asia/Tokyo',
      })
      formatDate(date, 'time', {
        hourCycle: 'h12',
        locale: 'en-GB',
        timeZone: 'Asia/Tokyo',
      })
    })
    expect(built).toBe(8)
  })

  test('builds one relative formatter per locale', () => {
    const built = countConstructions('RelativeTimeFormat', () => {
      formatRelativeDay(0, 'en-GB')
      formatRelativeDay(1, 'en-GB')
      formatRelativeDay(-1, 'fr-FR')
      formatRelativeTime(date, date, 'en-GB')
    })
    expect(built).toBe(2)
  })
})

describe('addDays', () => {
  test('rolls over months and years without mutating the input', () => {
    const date = new Date(2026, 11, 30, 9, 15)
    expect(addDays(date, 3)).toEqual(new Date(2027, 0, 2, 9, 15))
    expect(addDays(date, -30)).toEqual(new Date(2026, 10, 30, 9, 15))
    expect(date).toEqual(new Date(2026, 11, 30, 9, 15))
  })
})

describe('addMonths', () => {
  test('clamps the day to the end of a shorter month', () => {
    expect(addMonths(new Date(2026, 0, 31), 1)).toEqual(new Date(2026, 1, 28))
    expect(addMonths(new Date(2028, 0, 31), 1)).toEqual(new Date(2028, 1, 29))
    expect(addMonths(new Date(2026, 2, 31), -1)).toEqual(new Date(2026, 1, 28))
  })

  test('crosses years in both directions', () => {
    expect(addMonths(new Date(2026, 10, 20), 3)).toEqual(new Date(2027, 1, 20))
    expect(addMonths(new Date(2026, 1, 20), -3)).toEqual(new Date(2025, 10, 20))
  })
})

describe('addYears', () => {
  test('moves February 29 to February 28 in a common year', () => {
    expect(addYears(new Date(2028, 1, 29), 1)).toEqual(new Date(2029, 1, 28))
    expect(addYears(new Date(2026, 9, 20), -1)).toEqual(new Date(2025, 9, 20))
  })
})
