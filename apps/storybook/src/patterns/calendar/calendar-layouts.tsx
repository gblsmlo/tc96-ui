import { formatDate } from '@tc96/ui/helpers/date'
import {
  CalendarEventChip,
  CalendarEventChipOpenTrigger,
  CalendarEventChipTime,
  CalendarEventChipTitle,
  type CalendarRecordRenderContext,
  type CalendarRecordReschedule,
  CalendarView,
  type CalendarViewProps,
} from '@tc96/ui/patterns'
import { type ReactNode, useCallback, useMemo, useState } from 'react'
import { itemSchedule } from '../collection/fixtures/default-collection'
import type { CalendarControls } from './calendar-controls.ts'
import {
  CALENDAR_ANCHOR,
  CALENDAR_NOW,
  CALENDAR_TIME_ZONE,
  type CalendarSample,
  calendarSamples,
} from './calendar-data.ts'

type ConsumerHandledProps =
  | 'anchor'
  | 'collection'
  | 'getRecordSchedule'
  | 'now'
  | 'onRecordReschedule'
  | 'renderRecord'
  | 'timeZone'

export interface CalendarItemOptions {
  onOpen?: (record: CalendarSample) => void
  openTrigger?: boolean
  time?: boolean
}

export interface StatefulCalendarProps
  extends Omit<CalendarViewProps<CalendarSample>, ConsumerHandledProps>,
    CalendarItemOptions {
  initialRecords: readonly CalendarSample[]
  onRecordReschedule?: (
    change: CalendarRecordReschedule<CalendarSample>,
  ) => void
}

const minutesLabel = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`

const timeLabelOf = (
  record: CalendarSample,
  context: CalendarRecordRenderContext,
) =>
  context.startMinutes === null
    ? formatDate(new Date(record.start), 'time', {
        locale: 'pt-BR',
        timeZone: CALENDAR_TIME_ZONE,
      })
    : minutesLabel(context.startMinutes)

export const StatefulCalendar = ({
  initialRecords,
  onOpen,
  onRecordReschedule,
  openTrigger = true,
  time = true,
  ...props
}: Readonly<StatefulCalendarProps>) => {
  const [records, setRecords] = useState(initialRecords)
  const collection = useMemo(
    () => ({
      getKey: (record: CalendarSample) => record.id,
      getLabel: (record: CalendarSample) => record.title,
      groupings: [],
      records,
    }),
    [records],
  )

  const reschedule = useCallback(
    (change: CalendarRecordReschedule<CalendarSample>) => {
      onRecordReschedule?.(change)
      setRecords((current) =>
        current.map((record) =>
          record.id === change.recordKey
            ? {
                ...record,
                end: change.end?.toISOString() ?? null,
                isAllDay: change.isAllDay,
                start: change.start.toISOString(),
              }
            : record,
        ),
      )
      return true
    },
    [onRecordReschedule],
  )

  const renderRecord = useCallback(
    (record: CalendarSample, context: CalendarRecordRenderContext) => (
      <CalendarEventChip
        display={context.placement === 'time-grid' ? 'block' : 'chip'}
      >
        {time && !record.isAllDay ? (
          <CalendarEventChipTime>
            {timeLabelOf(record, context)}
          </CalendarEventChipTime>
        ) : null}
        <CalendarEventChipTitle>{record.title}</CalendarEventChipTitle>
        {openTrigger ? (
          <CalendarEventChipOpenTrigger
            aria-label={`Abrir ${record.title}`}
            onClick={() => onOpen?.(record)}
          />
        ) : null}
      </CalendarEventChip>
    ),
    [onOpen, openTrigger, time],
  )

  return (
    <CalendarView<CalendarSample>
      {...props}
      anchor={CALENDAR_ANCHOR}
      collection={collection}
      getRecordSchedule={itemSchedule}
      now={CALENDAR_NOW}
      onRecordReschedule={reschedule}
      renderRecord={renderRecord}
      timeZone={CALENDAR_TIME_ZONE}
    />
  )
}

export const CalendarFrame = ({
  children,
}: Readonly<{ children: ReactNode }>) => (
  <div className="flex min-h-0 flex-1 flex-col p-4">{children}</div>
)

export type CalendarHandlers = Pick<
  StatefulCalendarProps,
  | 'canRescheduleRecord'
  | 'onDaySelect'
  | 'onOpen'
  | 'onRecordReschedule'
  | 'onSlotSelect'
>

export const ComposedCalendar = ({
  empty,
  ...props
}: Readonly<CalendarControls & CalendarHandlers>) => (
  <CalendarFrame>
    <StatefulCalendar
      {...props}
      initialRecords={empty ? [] : calendarSamples}
      key={String(empty)}
    />
  </CalendarFrame>
)
