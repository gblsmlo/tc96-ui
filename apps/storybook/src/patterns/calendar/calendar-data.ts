import {
  type CollectionItem,
  collectionItems,
} from '../collection/fixtures/default-collection'

export interface CalendarSample extends CollectionItem {
  completed: boolean
}

export const CALENDAR_ANCHOR = new Date('2026-10-14T12:00:00.000Z')

export const CALENDAR_NOW = new Date('2026-10-14T15:00:00.000Z')

export const CALENDAR_TIME_ZONE = 'UTC'

export const calendarSamples: readonly CalendarSample[] = collectionItems.map(
  (item) => ({ ...item, completed: false }),
)

export const completedSampleId = 'item-1'

export const calendarSamplesWith = ({
  completed,
  empty,
}: Readonly<{ completed: boolean; empty: boolean }>): CalendarSample[] =>
  empty
    ? []
    : calendarSamples.map((sample) =>
        sample.id === completedSampleId ? { ...sample, completed } : sample,
      )
