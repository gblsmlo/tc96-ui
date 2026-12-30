'use client'

import {
  EventChip,
  EventChipOpenTrigger,
  EventChipTime,
  EventChipTitle,
} from '@tc96/patterns/calendar-view/composition/event-chip/event-chip'
import { CollectionListRow } from '@tc96/patterns/collection/composition/collection-record/collection-list-row'
import type {
  CollectionCalendarRecordProps,
  CollectionRecordProps,
} from '@tc96/patterns/collection/parts'
import type { calendar1Definition } from '../calendar-1-definition'
import { calendarChipTones } from '../lib/calendar-options'
import type { CalendarPartsOptions } from '../types'
import { calendarCaptionOf } from './calendar-cells'

/** An entry as a list row, with its caption and, once done, Completed under the title. */
export function CalendarListRow(
  props: CollectionRecordProps<
    typeof calendar1Definition,
    CalendarPartsOptions
  >,
) {
  return <CollectionListRow {...props} caption={calendarCaptionOf(props)} />
}

/** One piece of an entry on the calendar: a block in the time grid, a chip in the all-day strip or the month, toned by kind. */
export function CalendarChip(
  props: CollectionCalendarRecordProps<
    typeof calendar1Definition,
    CalendarPartsOptions
  >,
) {
  const { onOpen, openLabel, options, record, segment, texts } = props
  const time =
    !record.allDay && segment.placement !== 'all-day' && segment.isStart ? (
      <EventChipTime dateTime={record.start}>
        {options.formatters.time(record.start)}
      </EventChipTime>
    ) : null
  const title = <EventChipTitle>{record.title}</EventChipTitle>

  return (
    <EventChip
      aria-label={texts.entryName
        .replace('{kind}', texts.kinds[record.kind])
        .replace('{label}', record.title)}
      completed={Boolean(record.completed)}
      data-kind={record.kind}
      display={segment.placement === 'time-grid' ? 'block' : 'chip'}
      tone={calendarChipTones[record.kind]}
    >
      {segment.placement === 'month' ? (
        <>
          {time}
          {title}
        </>
      ) : (
        <>
          {title}
          {time}
        </>
      )}
      {onOpen ? (
        <EventChipOpenTrigger aria-label={openLabel} onClick={onOpen} />
      ) : null}
    </EventChip>
  )
}
