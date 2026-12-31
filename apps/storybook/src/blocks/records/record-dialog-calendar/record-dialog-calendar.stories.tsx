import {
  recordDialogCalendar1DisplayLabels,
  recordDialogCalendar1Labels,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-calendar'
import { RecordDialogForm, type ScheduleValue } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  eventGuests,
  eventSchema,
  eventValues,
} from './fixtures/record-dialog-calendar-1.ts'

/** The dialog that creates an event of the calendar. */
const meta = preview.meta({
  args: { variant: 'plain' },
  component: RecordDialogForm,
  parameters: { controls: { disable: true }, layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
})

/** For a new event on the slot the person picked in the calendar, with its guests and an end that comes after the start. */
export const RecordDialogCalendar1 = meta.story({
  args: {
    defaultValues: eventValues,
    displayLabels: recordDialogCalendar1DisplayLabels,
    layout: 'row',
    onCreate: fn(),
    onOpenChange: fn(),
    onVisibleChange: fn(),
    open: true,
    options: { guestIds: eventGuests },
    schema: eventSchema,
    validate: ({ schedule }) => {
      const { allDay, endTime, startTime } = schedule as ScheduleValue
      return allDay || (startTime && startTime < endTime)
        ? null
        : { schedule: recordDialogCalendar1Labels.endBeforeStart }
    },
  },
  name: 'RecordDialogCalendar1',
})
