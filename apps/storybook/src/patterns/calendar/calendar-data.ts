import {
  type CollectionItem,
  collectionItems,
} from '../collection/fixtures/default-collection'

export type CalendarSample = CollectionItem

export const CALENDAR_ANCHOR = new Date('2026-10-14T12:00:00.000Z')

export const CALENDAR_NOW = new Date('2026-10-14T15:00:00.000Z')

export const CALENDAR_TIME_ZONE = 'UTC'

export const calendarSamples: readonly CalendarSample[] = collectionItems
