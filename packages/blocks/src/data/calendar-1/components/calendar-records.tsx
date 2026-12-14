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
import { statusLabels } from '@tc96/primitives/lib/vocabulary'
import {
  DataCollectionListField,
  DataCollectionListRow,
} from '../../shared/collection/data-collection-record-parts'
import type { calendarDefinition } from '../calendar-definition'
import { calendarChipTones } from '../lib/calendar-options'
import type { CalendarPartsOptions } from '../types'
import {
  CalendarCancelCell,
  type CalendarCellProps,
  CalendarKindCell,
  CalendarModalityCell,
  CalendarOwnerCell,
  calendarCanCancel,
  calendarWhenOf,
} from './calendar-cells'

const openLabelOf = ({ record, texts }: CalendarCellProps) =>
  texts.openRecord.replace('{label}', record.title)

/** An entry as a list row: the title that opens it, when it happens, its kind, modality and owner, and Cancelar. */
export function CalendarListRow(
  props: CollectionRecordProps<typeof calendarDefinition, CalendarPartsOptions>,
) {
  const { record, report } = props
  return (
    <DataCollectionListRow
      actions={
        calendarCanCancel(record) ? (
          <CalendarCancelCell {...props} />
        ) : undefined
      }
      caption={[
        ...calendarWhenOf(props),
        ...(record.caption ? [record.caption] : []),
      ]}
      fields={
        <>
          <DataCollectionListField className="w-28" columnId="kind">
            <CalendarKindCell {...props} />
          </DataCollectionListField>
          <DataCollectionListField className="w-32" columnId="modality">
            <CalendarModalityCell {...props} />
          </DataCollectionListField>
          <DataCollectionListField className="w-6" columnId="owner">
            <CalendarOwnerCell {...props} avatarOnly />
          </DataCollectionListField>
        </>
      }
      mark={
        record.completed ? (
          <span className="shrink-0 text-muted-foreground">
            {statusLabels.done}
          </span>
        ) : undefined
      }
      onOpen={() => report({ id: record.id, type: 'open' })}
      openLabel={openLabelOf(props)}
      title={record.title}
    />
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
