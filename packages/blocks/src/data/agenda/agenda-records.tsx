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
} from '../shared/collection/data-collection-record-parts'
import {
  AgendaCancelCell,
  type AgendaCellProps,
  AgendaKindCell,
  AgendaModalityCell,
  AgendaOwnerCell,
  agendaCanCancel,
  agendaWhenOf,
} from './agenda-cells'
import type { agendaDefinition } from './agenda-definition'
import { agendaChipTones } from './agenda-options'
import type { AgendaPartsOptions } from './types'

const openLabelOf = ({ record, texts }: AgendaCellProps) =>
  texts.openRecord.replace('{label}', record.title)

/** An entry as a list row: the title that opens it, when it happens, its kind, modality and owner, and Cancelar. */
export function AgendaListRow(
  props: CollectionRecordProps<typeof agendaDefinition, AgendaPartsOptions>,
) {
  const { record, report } = props
  return (
    <DataCollectionListRow
      actions={
        agendaCanCancel(record) ? <AgendaCancelCell {...props} /> : undefined
      }
      caption={[
        ...agendaWhenOf(props),
        ...(record.caption ? [record.caption] : []),
      ]}
      fields={
        <>
          <DataCollectionListField className="w-28" columnId="kind">
            <AgendaKindCell {...props} />
          </DataCollectionListField>
          <DataCollectionListField className="w-32" columnId="modality">
            <AgendaModalityCell {...props} />
          </DataCollectionListField>
          <DataCollectionListField className="w-6" columnId="owner">
            <AgendaOwnerCell {...props} avatarOnly />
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
export function AgendaCalendarChip(
  props: CollectionCalendarRecordProps<
    typeof agendaDefinition,
    AgendaPartsOptions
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
      tone={agendaChipTones[record.kind]}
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
