'use client'

import { ArrowSquareOutIcon, XCircleIcon } from '@phosphor-icons/react'
import { toZonedDateTime } from '@tc96/core/helpers/zoned-date-time'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  defaultDataCollectionLocale,
  defaultDataCollectionTimeZone,
} from '../shared/collection/labels'
import { calendarDefinition } from './calendar-definition'
import {
  CalendarKindCell,
  CalendarLocationCell,
  CalendarModalityCell,
  CalendarOwnerCell,
  CalendarTitleCell,
  CalendarWhenCell,
} from './components/calendar-cells'
import {
  CalendarNavigation,
  CalendarPeriodSwitch,
} from './components/calendar-navigation'
import { CalendarChip, CalendarListRow } from './components/calendar-records'
import { createCalendarFormatters } from './lib/calendar-range'
import type { CalendarPartsOptions } from './types'

const today = toZonedDateTime(new Date(), defaultDataCollectionTimeZone).date

export const calendarParts = defineCollectionParts<
  typeof calendarDefinition,
  CalendarPartsOptions
>(calendarDefinition, {
  cells: {
    title: CalendarTitleCell,
    kind: CalendarKindCell,
    when: CalendarWhenCell,
    modality: CalendarModalityCell,
    location: CalendarLocationCell,
    owner: CalendarOwnerCell,
  },
  icons: { cancel: XCircleIcon, open: ArrowSquareOutIcon },
  // `Calendar` replaces these with its own; they only let the map stand alone.
  options: {
    anchor: today,
    formatters: createCalendarFormatters(
      defaultDataCollectionLocale,
      defaultDataCollectionTimeZone,
      1,
    ),
    onAnchorChange: () => {},
    onPeriodChange: () => {},
    owners: [],
    period: 'week',
    today,
  },
  records: { calendar: CalendarChip, list: CalendarListRow },
  slots: {
    toolbarCenter: CalendarPeriodSwitch,
    toolbarLeft: CalendarNavigation,
  },
})
