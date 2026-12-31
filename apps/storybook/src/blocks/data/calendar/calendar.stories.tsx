import {
  ArrowSquareOutIcon,
  CaretLeftIcon,
  CaretRightIcon,
  XCircleIcon,
} from '@phosphor-icons/react'
import {
  addCalendarDays,
  type CalendarDate,
  calendarDateKey,
  calendarDateToDate,
  calendarRange,
  parseCalendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import { formatDate, formatDateRange } from '@tc96/core/helpers/date'
import {
  fromZonedDateTime,
  toZonedDateTime,
} from '@tc96/core/helpers/zoned-date-time'
import {
  type CalendarViewMode,
  Collection,
  type CollectionCalendarRecordProps,
  type CollectionCellProps,
  CollectionListRow,
  type CollectionSlotProps,
  type CollectionStateOf,
  CollectionTitle,
  defineCollectionParts,
  emptyScheduleValue,
  EventChip,
  EventChipOpenTrigger,
  EventChipTime,
  EventChipTitle,
  initialCollectionState,
  PersonProperty,
  ScheduleProperty,
  SelectProperty,
  TextProperty,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  applyRecordsAction,
  pageOfRecords,
} from '../shared/collection-records.ts'
import {
  calendarCollection,
  calendarNow,
  calendarRules,
  calendarToday,
  eventGroups,
  eventKindOptions,
  eventModalityOptions,
  eventPeople,
  type EventRecord,
  events,
} from './fixtures/calendar.ts'

interface CalendarOptions {
  readonly anchor: CalendarDate
  readonly onAnchorChange: (anchor: CalendarDate) => void
  readonly onPeriodChange: (period: CalendarViewMode) => void
  readonly period: CalendarViewMode
}

type EventCell = CollectionCellProps<typeof calendarCollection, CalendarOptions>
type CalendarSlotProps = CollectionSlotProps<
  typeof calendarCollection,
  CalendarOptions
>

const periods = ['day', 'week', 'month'] as const
const timeZone = 'America/Sao_Paulo'

const dayOf = (instant: Date) =>
  calendarDateKey(toZonedDateTime(instant, timeZone).date)

const captionOf = ({ record, texts }: Pick<EventCell, 'record' | 'texts'>) => [
  ...(record.caption ? [record.caption] : []),
  ...(record.completed ? [texts.completedCaption] : []),
]

function WhenCell({ labels, locale, record }: EventCell) {
  const day = parseCalendarDateKey(record.day)
  const timeOf = (instant: string | null) =>
    instant && !record.allDay
      ? formatDate(new Date(instant), 'time', { locale, timeZone })
      : ''
  return (
    <ScheduleProperty
      ariaLabel={labels.columns.when}
      locale={locale}
      readOnly
      value={{
        ...emptyScheduleValue,
        allDay: record.allDay,
        endTime: timeOf(record.end),
        from: day && calendarDateToDate(day),
        startTime: timeOf(record.start),
      }}
      variant="plain"
    />
  )
}

function ModalityCell({ labels, record }: EventCell) {
  if (!record.modality) return null
  return (
    <SelectProperty
      ariaLabel={labels.columns.modality}
      options={eventModalityOptions}
      value={record.modality}
      variant="plain"
    />
  )
}

function OwnerCell({ labels, record, texts }: EventCell) {
  return (
    <PersonProperty
      ariaLabel={labels.columns.owner}
      options={eventPeople.map(({ id, label }) => ({ label, value: id }))}
      placeholder={texts.unassigned}
      value={record.ownerId ?? null}
      variant="plain"
    />
  )
}

const chipTones = {
  appointment: 'primary',
  deadline: 'destructive',
  due: 'warning',
  task: 'primary',
} as const

function CalendarChip({
  locale,
  onOpen,
  openLabel,
  record,
  segment,
  texts,
}: CollectionCalendarRecordProps<typeof calendarCollection, CalendarOptions>) {
  const { allDay, completed, kind, start, title } = record
  const { isStart, placement } = segment
  const time =
    !allDay && placement !== 'all-day' && isStart ? (
      <EventChipTime dateTime={start}>
        {formatDate(new Date(start), 'time', { locale, timeZone })}
      </EventChipTime>
    ) : null
  return (
    <EventChip
      aria-label={texts.entryName
        .replace('{kind}', texts.kinds[kind])
        .replace('{label}', title)}
      completed={completed}
      display={placement === 'time-grid' ? 'block' : 'chip'}
      tone={chipTones[kind]}
    >
      {placement === 'month' ? time : null}
      <EventChipTitle>{title}</EventChipTitle>
      {placement === 'month' ? null : time}
      {onOpen ? (
        <EventChipOpenTrigger aria-label={openLabel} onClick={onOpen} />
      ) : null}
    </EventChip>
  )
}

function periodTitle(
  anchor: CalendarDate,
  period: CalendarViewMode,
  locale: string,
) {
  if (period === 'day') return formatDate(anchor, 'day', { locale })
  if (period === 'month') return formatDate(anchor, 'monthLong', { locale })
  const days = calendarRange(anchor, 'week', 1)
  const first = days[0] ?? anchor
  const last = days.at(-1) ?? anchor
  return formatDateRange(
    first,
    last,
    first.year === last.year ? 'day' : 'date',
    { locale },
  )
}

function shiftAnchor(
  anchor: CalendarDate,
  period: CalendarViewMode,
  direction: -1 | 1,
): CalendarDate {
  if (period !== 'month')
    return addCalendarDays(anchor, (period === 'week' ? 7 : 1) * direction)
  const month = anchor.month + direction
  return {
    day: 1,
    month: ((month + 11) % 12) + 1,
    year: anchor.year + Math.floor((month - 1) / 12),
  }
}

function PeriodNavigation({ locale, options, texts }: CalendarSlotProps) {
  const { anchor, onAnchorChange, period } = options
  return (
    <Stack align="center" className="min-w-0" direction="row">
      <ToolbarButton
        onClick={() => onAnchorChange(calendarToday)}
        render={<Button variant="secondary" />}
      >
        {texts.today}
      </ToolbarButton>
      <ToolbarButton
        aria-label={texts.previous}
        onClick={() => onAnchorChange(shiftAnchor(anchor, period, -1))}
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <CaretLeftIcon aria-hidden="true" />
      </ToolbarButton>
      <ToolbarButton
        aria-label={texts.next}
        onClick={() => onAnchorChange(shiftAnchor(anchor, period, 1))}
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <CaretRightIcon aria-hidden="true" />
      </ToolbarButton>
      <Text
        aria-live="polite"
        className="min-w-0 first-letter:uppercase"
        render={<p />}
        size="sm"
        truncate
        weight="medium"
      >
        {periodTitle(anchor, period, locale)}
      </Text>
    </Stack>
  )
}

function PeriodSwitch({ options, texts }: CalendarSlotProps) {
  const { onPeriodChange, period } = options
  return (
    <ToggleGroup
      aria-label={texts.period}
      onValueChange={([next]) => {
        const value = periods.find((item) => item === next)
        if (value) onPeriodChange(value)
      }}
      value={[period]}
    >
      {periods.map((item) => (
        <ToggleGroupItem
          key={item}
          render={
            <Button
              size="sm"
              variant={item === period ? 'secondary' : 'ghost'}
            />
          }
          value={item}
        >
          {texts.periods[item]}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

const calendarParts = defineCollectionParts<
  typeof calendarCollection,
  CalendarOptions
>(calendarCollection, {
  cells: {
    kind: ({ labels, record }) => (
      <SelectProperty
        ariaLabel={labels.columns.kind}
        options={eventKindOptions}
        value={record.kind}
        variant="plain"
      />
    ),
    location: ({ labels, record, texts }) => (
      <TextProperty
        ariaLabel={labels.columns.location}
        labels={{ fallback: texts.noLocation }}
        value={record.location ?? null}
        variant="plain"
      />
    ),
    modality: ModalityCell,
    owner: OwnerCell,
    title: (props) => (
      <CollectionTitle
        caption={captionOf(props)}
        marks={props.marks}
        title={props.record.title}
      />
    ),
    when: WhenCell,
  },
  icons: { cancel: XCircleIcon, open: ArrowSquareOutIcon },
  options: {
    anchor: calendarToday,
    onAnchorChange: () => {},
    onPeriodChange: () => {},
    period: 'week',
  },
  records: {
    calendar: CalendarChip,
    list: (props) => (
      <CollectionListRow {...props} caption={captionOf(props)} />
    ),
  },
  slots: { toolbarCenter: PeriodSwitch, toolbarLeft: PeriodNavigation },
})

/** Only the options of a grouping that some event of the period has, so no group shows up empty. */
function groupsOf(shown: readonly EventRecord[], locale: string) {
  const { calendars, kinds, modalities, owners } = eventGroups
  return {
    calendars: calendars.filter(({ id }) =>
      shown.some(({ calendar }) => calendar === id),
    ),
    days: [...new Set(shown.map(({ day }) => day))].map((id) => ({
      id,
      label: formatDate(parseCalendarDateKey(id) ?? calendarToday, 'dayFull', {
        locale,
      }),
    })),
    kinds: kinds.filter(({ id }) => shown.some(({ kind }) => kind === id)),
    modalities: modalities.filter(({ id }) =>
      shown.some(({ modality }) => modality === id),
    ),
    owners: owners.filter(({ id }) =>
      shown.some(({ ownerId }) => ownerId === id),
    ),
    people: eventPeople,
  }
}

/** The agenda of a team: appointments, tasks and due dates by day, week or month, or as a list and a table grouped by day. */
const meta = preview.meta({
  args: {
    calendar: {
      anchor: calendarNow,
      canRescheduleRecord: ({ movable }) => movable,
      getRecordSchedule: ({ allDay, end, start }) => ({
        end: end ? new Date(end) : null,
        isAllDay: allDay,
        start: new Date(start),
      }),
      mode: 'week',
      now: calendarNow,
      weekStartsOn: 1,
    },
    definition: calendarCollection,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    parts: calendarParts,
    records: events,
    timeZone,
  },
  component: Collection<typeof calendarCollection, CalendarOptions>,
  decorators: [
    (Story) => (
      <div className="flex h-[40rem] flex-col">
        <Story />
      </div>
    ),
  ],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Data/Calendar',
})

/** For the week of a person or a team, where an event is dragged to another time and an empty slot starts a new one. */
export const Calendar1 = meta.story({
  name: 'Calendar1',
  parameters: { docs: { source: { inlineLimit: 1100 } } },
  render: function Render({ onAction, onStateChange, ...args }) {
    const [state, setState] = useState<
      CollectionStateOf<typeof calendarCollection>
    >(() => initialCollectionState(calendarCollection))
    const [records, setRecords] = useState(args.records)
    const [anchor, setAnchor] = useState<CalendarDate>(calendarToday)
    const [period, setPeriod] = useState<CalendarViewMode>('week')
    const days = calendarRange(anchor, period, 1).map(calendarDateKey)
    const shown = pageOfRecords(
      records.filter(({ day }) => days.includes(day)),
      state.layout === 'calendar'
        ? { ...state, filters: { favorite: state.filters.favorite } }
        : state,
      calendarRules,
    )
    return (
      <Collection
        {...args}
        calendar={{
          ...args.calendar,
          anchor: fromZonedDateTime({ date: anchor, minutes: 720 }, timeZone),
          mode: period,
          onDaySelect: (date) => {
            setPeriod('day')
            setAnchor(date)
          },
          onSlotSelect: (payload) =>
            onAction?.({ event: 'createAt', payload, type: 'event' }),
        }}
        catalogs={groupsOf(shown.records, 'pt-BR')}
        onAction={(action) => {
          if (action.type === 'event' && action.event === 'reschedule') {
            const { end, isAllDay, recordKey, start } = action.payload
            setRecords((current) =>
              current.map((event) =>
                event.id === recordKey
                  ? {
                      ...event,
                      allDay: isAllDay,
                      day: dayOf(start),
                      end: end && end.toISOString(),
                      start: start.toISOString(),
                    }
                  : event,
              ),
            )
          } else if (action.type === 'run' && action.action === 'cancel')
            setRecords((current) =>
              current.filter(({ id }) => !action.ids.includes(id)),
            )
          else
            setRecords((current) =>
              applyRecordsAction(current, action, calendarRules),
            )
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          setState(next)
          onStateChange?.(next, change)
        }}
        pageCount={shown.pageCount}
        parts={{
          ...calendarParts,
          options: {
            anchor,
            onAnchorChange: setAnchor,
            onPeriodChange: setPeriod,
            period,
          },
        }}
        records={shown.records}
        state={{ ...state, page: shown.page }}
        total={shown.total}
      />
    )
  },
})
