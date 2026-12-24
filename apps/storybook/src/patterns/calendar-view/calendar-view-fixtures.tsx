import type { Decorator } from '@storybook/react-vite'
import { formatDate } from '@tc96/core/helpers/date'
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
import {
  type CollectionItem,
  collectionItems,
  itemSchedule,
} from '../collection/fixtures/default-collection'
import { calendarViewPtBr } from '../../vocabulary/pt-br/patterns/calendar-view.ts'

export type CalendarSample = CollectionItem

export const CALENDAR_ANCHOR = new Date('2026-10-14T12:00:00.000Z')

export const CALENDAR_NOW = new Date('2026-10-14T15:00:00.000Z')

export const CALENDAR_TIME_ZONE = 'UTC'

export const calendarSamples: readonly CalendarSample[] = collectionItems

export const firstSample = calendarSamples[0] as CalendarSample

export const blockSample = calendarSamples[7] as CalendarSample

export const overflowDayLabel = formatDate(
  { day: 14, month: 10, year: 2026 },
  'dateFull',
  { locale: 'pt-BR' },
)

export const sundayColumnLabel = formatDate(
  { day: 11, month: 10, year: 2026 },
  'dateFull',
  { locale: 'pt-BR' },
)

export const CalendarCanvas: Decorator = (Story) => (
  <div className="flex h-[min(calc(100dvh-2rem),67.5rem)] min-h-[36rem] w-[calc(100vw-2rem)] max-w-[1280px] flex-col">
    <Story />
  </div>
)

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
