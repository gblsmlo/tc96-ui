import type { ArgTypes } from '@storybook/react-vite'
import type { CalendarEventChipTone, CalendarViewMode } from '@tc96/ui/patterns'

export const calendarModes: CalendarViewMode[] = ['day', 'week', 'month']

export const calendarEventChipTones = [
  'primary',
  'success',
  'warning',
  'destructive',
] as const satisfies readonly NonNullable<CalendarEventChipTone>[]

export const calendarLocales = ['pt-BR', 'en-US'] as const

export type CalendarLocale = (typeof calendarLocales)[number]

export interface CalendarControls {
  empty: boolean
  loading: boolean
  locale: CalendarLocale
  maxVisibleMonthRecords: number
  mode: CalendarViewMode
  openTrigger: boolean
  time: boolean
}

export const calendarControlArgs: CalendarControls = {
  empty: false,
  loading: false,
  locale: 'pt-BR',
  maxVisibleMonthRecords: 3,
  mode: 'week',
  openTrigger: true,
  time: true,
}

export const calendarControlArgTypes: Partial<ArgTypes<CalendarControls>> = {
  empty: {
    control: 'boolean',
    description: 'Passes a collection with no records.',
  },
  loading: {
    control: 'boolean',
    description:
      'The `loading` of `CalendarView`: skeletons replace the items.',
  },
  locale: {
    control: 'inline-radio',
    description: 'The `locale` of `CalendarView`, for the date labels.',
    options: calendarLocales,
  },
  maxVisibleMonthRecords: {
    control: { max: 4, min: 1, step: 1, type: 'number' },
    description:
      'The `maxVisibleMonthRecords` of `CalendarView`; acts only in `month`, where Wednesday 14 holds four items.',
  },
  mode: {
    control: 'inline-radio',
    description: 'The `mode` of `CalendarView`.',
    options: calendarModes,
  },
  openTrigger: {
    control: 'boolean',
    description:
      'Adds a `CalendarEventChipOpenTrigger` to every item, which turns the whole item into a button.',
  },
  time: {
    control: 'boolean',
    description:
      'Adds a `CalendarEventChipTime` to every timed item; all-day items never have one.',
  },
}
