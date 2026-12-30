import type { Decorator } from '@storybook/react-vite'
import { formatDate } from '@tc96/core/helpers/date'
import type {
  CalendarRecordRenderContext,
  CalendarViewProps,
} from '@tc96/patterns'
import {
  type CollectionItem,
  collectionItems,
} from '../collection/fixtures/default-collection'

export type CalendarSample = CollectionItem

export const CALENDAR_ANCHOR = new Date('2026-10-14T12:00:00.000Z')

export const CALENDAR_NOW = new Date('2026-10-14T15:00:00.000Z')

export const CALENDAR_TIME_ZONE = 'UTC'

export const calendarSamples: readonly CalendarSample[] = collectionItems

export const firstSample = calendarSamples[0] as CalendarSample

export const blockSample = calendarSamples[7] as CalendarSample

export const overflowDayLabel = formatDate(
  { day: 14, month: 10, year: 2026 },
  'dateFull',
  { locale: 'pt-BR' },
)

export const sundayColumnLabel = formatDate(
  { day: 11, month: 10, year: 2026 },
  'dateFull',
  { locale: 'pt-BR' },
)

const minutesLabel = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`

export const timeLabelOf = (
  record: CalendarSample,
  context: CalendarRecordRenderContext,
) =>
  context.startMinutes === null
    ? formatDate(new Date(record.start), 'time', {
        locale: 'pt-BR',
        timeZone: CALENDAR_TIME_ZONE,
      })
    : minutesLabel(context.startMinutes)

export const calendarControls = {
  include: [
    'mode',
    'weekStartsOn',
    'maxVisibleMonthRecords',
    'loading',
    'loadingCount',
    'locale',
  ] satisfies (keyof CalendarViewProps<CalendarSample>)[],
}

export const CalendarCanvas: Decorator = (Story) => (
  <div className="flex h-[min(calc(100dvh-2rem),67.5rem)] min-h-[36rem] w-[calc(100vw-2rem)] max-w-[1280px] flex-col">
    <Story />
  </div>
)
