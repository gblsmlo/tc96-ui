import {
  type CalendarRecordRenderContext,
  CalendarView,
  EventChip,
  EventChipOpenTrigger,
  type EventChipProps,
  EventChipTime,
  EventChipTitle,
} from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import {
  CALENDAR_ANCHOR,
  CALENDAR_NOW,
  CALENDAR_TIME_ZONE,
  CalendarCanvas,
  calendarControls,
  timeLabelOf,
} from './calendar-view-fixtures'
import preview from '../../../.storybook/preview'
import {
  type CollectionItem,
  collectionItems,
  createItemCollection,
  itemSchedule,
} from '../collection/fixtures/default-collection'
import { calendarViewPtBr } from './fixtures/calendar-view-texts.ts'

const meta = preview.meta({
  args: {
    anchor: CALENDAR_ANCHOR,
    collection: createItemCollection(collectionItems),
    getRecordSchedule: itemSchedule,
    labels: calendarViewPtBr.labels,
    locale: 'pt-BR',
    mode: 'week',
    now: CALENDAR_NOW,
    onDaySelect: fn(),
    onRecordReschedule: fn(),
    onSlotSelect: fn(),
    renderRecord: (
      record: CollectionItem,
      context: CalendarRecordRenderContext,
    ) => <ItemChip context={context} record={record} />,
    timeZone: CALENDAR_TIME_ZONE,
  },
  component: CalendarView<CollectionItem>,
  decorators: [CalendarCanvas],
  parameters: { controls: calendarControls },
  render: function Render({ onRecordReschedule, ...args }) {
    const [records, setRecords] = useState(args.collection.records)
    return (
      <div className="flex min-h-0 flex-1 flex-col p-4">
        <CalendarView
          {...args}
          collection={{ ...args.collection, records }}
          onRecordReschedule={(change) => {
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
          }}
        />
      </div>
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/CalendarView/Variants',
})

function ItemChip({
  context,
  record,
  ...props
}: Readonly<
  Pick<EventChipProps, 'completed' | 'tone'> & {
    context: CalendarRecordRenderContext
    record: CollectionItem
  }
>) {
  return (
    <EventChip
      display={context.placement === 'time-grid' ? 'block' : 'chip'}
      {...props}
    >
      {record.isAllDay ? null : (
        <EventChipTime>{timeLabelOf(record, context)}</EventChipTime>
      )}
      <EventChipTitle>{record.title}</EventChipTitle>
      <EventChipOpenTrigger aria-label={`Abrir ${record.title}`} />
    </EventChip>
  )
}

/** For an item that went well, such as a confirmed meeting. */
export const ItemSuccess = meta.story({
  args: {
    renderRecord: (record, context) => (
      <ItemChip context={context} record={record} tone="success" />
    ),
  },
})

/** For an item that needs attention soon. */
export const ItemWarning = meta.story({
  args: {
    renderRecord: (record, context) => (
      <ItemChip context={context} record={record} tone="warning" />
    ),
  },
})

/** For an item that is late or was refused. */
export const ItemDestructive = meta.story({
  args: {
    renderRecord: (record, context) => (
      <ItemChip context={context} record={record} tone="destructive" />
    ),
  },
})

/** For an item already done, which stays on the calendar. */
export const ItemCompleted = meta.story({
  args: {
    renderRecord: (record, context) => (
      <ItemChip context={context} record={record} completed />
    ),
  },
})
