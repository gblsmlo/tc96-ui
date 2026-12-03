import {
  CalendarEventChip,
  CalendarEventChipOpenTrigger,
  CalendarEventChipTime,
  CalendarEventChipTitle,
} from '@tc96/ui/patterns/calendar/composition/calendar-event-chip/calendar-event-chip'
import type { CollectionCalendarViewProps } from '@tc96/ui/patterns/collection/composition/collection-layout-outlet'
import { DataCollectionListRow } from '../shared/collection/data-collection-record-parts'
import {
  AgendaCancelButton,
  AgendaCompletedMark,
  type AgendaFieldContext,
  AgendaKindField,
  AgendaModalityField,
  AgendaOwnerField,
  agendaCaptionOf,
  canCancelAgenda,
} from './agenda-fields'
import { agendaChipTones } from './agenda-options'
import type { AgendaEntry } from './types'

type AgendaRenderContext = Parameters<
  CollectionCalendarViewProps<AgendaEntry>['renderRecord']
>[1]

export const renderAgendaListRow =
  (context: AgendaFieldContext) => (entry: AgendaEntry) => {
    const { labels, onOpen } = context
    return (
      <DataCollectionListRow
        actions={
          canCancelAgenda(context, entry) ? (
            <AgendaCancelButton context={context} entry={entry} />
          ) : undefined
        }
        caption={agendaCaptionOf({ context, entry })}
        fields={
          <>
            <AgendaKindField context={context} entry={entry} />
            <AgendaModalityField context={context} entry={entry} />
            <AgendaOwnerField avatarOnly context={context} entry={entry} />
          </>
        }
        mark={
          entry.completed ? (
            <AgendaCompletedMark context={context} entry={entry} />
          ) : undefined
        }
        onOpen={onOpen ? () => onOpen(entry) : undefined}
        openLabel={labels.openEntry(entry.title)}
        title={entry.title}
      />
    )
  }

export const renderAgendaCalendarChip =
  (context: AgendaFieldContext) =>
  (entry: AgendaEntry, placement: AgendaRenderContext) => {
    const { formatters, labels, onOpen } = context
    const showsTime =
      !entry.allDay && placement.placement !== 'all-day' && placement.isStart
    const time = showsTime ? (
      <CalendarEventChipTime dateTime={entry.start}>
        {formatters.time(entry.start)}
      </CalendarEventChipTime>
    ) : null
    const title = <CalendarEventChipTitle>{entry.title}</CalendarEventChipTitle>

    return (
      <CalendarEventChip
        aria-label={labels.entryName(labels.kinds[entry.kind], entry.title)}
        completed={Boolean(entry.completed)}
        data-kind={entry.kind}
        display={placement.placement === 'time-grid' ? 'block' : 'chip'}
        tone={agendaChipTones[entry.kind]}
      >
        {placement.placement === 'month' ? (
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
          <CalendarEventChipOpenTrigger
            aria-label={labels.openEntry(entry.title)}
            onClick={() => onOpen(entry)}
          />
        ) : null}
      </CalendarEventChip>
    )
  }
