'use client'

import {
  CalendarEventChip,
  CalendarEventChipOpenTrigger,
  CalendarEventChipTime,
  CalendarEventChipTitle,
} from '@tc96/patterns/calendar/composition/calendar-event-chip/calendar-event-chip'
import type {
  CollectionCalendarRecordProps,
  CollectionRecordProps,
} from '@tc96/patterns/collection/parts'
import {
  ListRow,
  ListRowBody,
  ListRowDescription,
  ListRowHeader,
  ListRowLeading,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowTitle,
  ListRowTrailing,
} from '@tc96/patterns/list-view/components/list-row'
import { statusLabels } from '@tc96/primitives/lib/vocabulary'
import { DataCollectionCaption } from '../../shared/collection/data-collection-record-parts'
import type { calendarDefinition } from '../calendar-definition'
import { calendarChipTones } from '../lib/calendar-options'
import type { CalendarPartsOptions } from '../types'
import type { CalendarCellProps } from './calendar-cells'

const openLabelOf = ({ record, texts }: CalendarCellProps) =>
  texts.openRecord.replace('{label}', record.title)

/** An entry as a list row: the select box when the definition has `selection`, the title that opens it, its caption and, once done, Concluído under it, and the `fields` the collection draws from `layouts.list`. */
export function CalendarListRow(
  props: CollectionRecordProps<typeof calendarDefinition, CalendarPartsOptions>,
) {
  const { fields, onSelectedChange, record, report, selected, texts } = props
  const caption = [
    ...(record.caption ? [record.caption] : []),
    ...(record.completed ? [statusLabels.done] : []),
  ]
  return (
    <ListRow interactive selected={selected}>
      {onSelectedChange ? (
        <ListRowLeading>
          <ListRowSelect
            aria-label={texts.selectRecord.replace('{label}', record.title)}
            checked={selected}
            onCheckedChange={(checked) => onSelectedChange(checked === true)}
          />
        </ListRowLeading>
      ) : null}
      <ListRowBody>
        <ListRowHeader>
          <ListRowTitle>
            <ListRowOpenTrigger
              aria-label={openLabelOf(props)}
              onClick={() => report({ id: record.id, type: 'open' })}
            >
              {record.title}
            </ListRowOpenTrigger>
          </ListRowTitle>
        </ListRowHeader>
        {caption.length > 0 ? (
          <ListRowDescription>
            <DataCollectionCaption parts={caption} />
          </ListRowDescription>
        ) : null}
      </ListRowBody>
      <ListRowTrailing>{fields}</ListRowTrailing>
    </ListRow>
  )
}

/** One piece of an entry on the calendar: a block in the time grid, a chip in the all-day strip or the month, toned by kind. */
export function CalendarChip(
  props: CollectionCalendarRecordProps<
    typeof calendarDefinition,
    CalendarPartsOptions
  >,
) {
  const { options, record, report, segment, texts } = props
  const time =
    !record.allDay && segment.placement !== 'all-day' && segment.isStart ? (
      <CalendarEventChipTime dateTime={record.start}>
        {options.formatters.time(record.start)}
      </CalendarEventChipTime>
    ) : null
  const title = <CalendarEventChipTitle>{record.title}</CalendarEventChipTitle>

  return (
    <CalendarEventChip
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
      <CalendarEventChipOpenTrigger
        aria-label={openLabelOf(props)}
        onClick={() => report({ id: record.id, type: 'open' })}
      />
    </CalendarEventChip>
  )
}
