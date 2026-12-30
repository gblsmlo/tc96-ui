import {
  type CalendarRecordRenderContext,
  type CalendarRecordReschedule,
  CalendarView,
  type CalendarViewMode,
  type CalendarViewProps,
  EventChip,
  EventChipOpenTrigger,
  EventChipTime,
  EventChipTitle,
  type EventChipTone,
} from '@tc96/patterns'
import { type ReactNode, useCallback, useMemo, useState } from 'react'
import { itemSchedule } from '../collection/fixtures/default-collection'
import {
  CALENDAR_ANCHOR,
  CALENDAR_NOW,
  CALENDAR_TIME_ZONE,
  type CalendarSample,
  calendarSamples,
  firstSample,
  timeLabelOf,
} from './calendar-view-fixtures'
import { calendarViewPtBr } from './fixtures/calendar-view-texts.ts'

type ConsumerHandledProps =
  | 'anchor'
  | 'collection'
  | 'getRecordSchedule'
  | 'now'
  | 'onRecordReschedule'
  | 'renderRecord'
  | 'timeZone'

export interface CalendarItemOptions {
  completed?: boolean
  empty?: boolean
  movable?: boolean
  onOpen?: (record: CalendarSample) => void
  openTrigger?: boolean
  time?: boolean
  tone?: EventChipTone
}

export interface StatefulCalendarProps
  extends
    Omit<CalendarViewProps<CalendarSample>, ConsumerHandledProps>,
    CalendarItemOptions {
  initialRecords: readonly CalendarSample[]
  onRecordReschedule?: (
    change: CalendarRecordReschedule<CalendarSample>,
  ) => boolean | Promise<boolean>
}

export const StatefulCalendar = ({
  completed = false,
  empty = false,
  initialRecords,
  movable = true,
  onOpen,
  onRecordReschedule,
  openTrigger = true,
  time = true,
  tone = 'primary',
  ...props
}: Readonly<StatefulCalendarProps>) => {
  const [records, setRecords] = useState(empty ? [] : initialRecords)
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
    async (change: CalendarRecordReschedule<CalendarSample>) => {
      const accepted = (await onRecordReschedule?.(change)) ?? true
      if (!accepted) return false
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
      <EventChip
        completed={completed}
        display={context.placement === 'time-grid' ? 'block' : 'chip'}
        tone={tone}
      >
        {time && !record.isAllDay ? (
          <EventChipTime>{timeLabelOf(record, context)}</EventChipTime>
        ) : null}
        <EventChipTitle>{record.title}</EventChipTitle>
        {openTrigger ? (
          <EventChipOpenTrigger
            aria-label={`Abrir ${record.title}`}
            onClick={() => onOpen?.(record)}
          />
        ) : null}
      </EventChip>
    ),
    [completed, onOpen, openTrigger, time, tone],
  )

  return (
    <CalendarView<CalendarSample>
      {...calendarViewPtBr}
      locale="pt-BR"
      {...props}
      anchor={CALENDAR_ANCHOR}
      collection={collection}
      getRecordSchedule={itemSchedule}
      now={CALENDAR_NOW}
      {...(movable ? { onRecordReschedule: reschedule } : {})}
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

export type CalendarStoryArgs = CalendarItemOptions &
  Pick<
    StatefulCalendarProps,
    | 'canRescheduleRecord'
    | 'loading'
    | 'maxVisibleMonthRecords'
    | 'mode'
    | 'onDaySelect'
    | 'onRecordReschedule'
    | 'onSlotSelect'
    | 'weekStartsOn'
  >

export const calendarArgs: CalendarStoryArgs = {
  mode: 'week' satisfies CalendarViewMode,
}

export const ComposedCalendar = (args: Readonly<CalendarStoryArgs>) => (
  <CalendarFrame>
    <StatefulCalendar
      locale="pt-BR"
      {...args}
      initialRecords={calendarSamples}
    />
  </CalendarFrame>
)

let releaseMove: (accepted: boolean) => void = () => {}

export const releaseRefusedMove = (accepted: boolean) => {
  releaseMove(accepted)
}

export const RefusedMoveCalendar = ({
  onRecordReschedule,
}: Readonly<{
  onRecordReschedule?: (
    change: CalendarRecordReschedule<CalendarSample>,
  ) => boolean | Promise<boolean>
}>) => (
  <CalendarFrame>
    <StatefulCalendar
      locale="pt-BR"
      initialRecords={[firstSample]}
      mode="week"
      onRecordReschedule={async (change) => {
        await onRecordReschedule?.(change)
        return new Promise<boolean>((resolve) => {
          releaseMove = resolve
        })
      }}
    />
  </CalendarFrame>
)
