import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogCalendar1 } from '@tc96/blocks/application/record-dialog/calendar/record-dialog-calendar-1'
import { fn } from 'storybook/test'
import {
  recordDialogCalendarPeople,
  recordDialogCalendarSlot,
} from '../fixtures/record-dialog-calendar.ts'

const meta = {
  args: {
    onCreate: fn(),
    onOpenChange: fn(),
    onVisibleChange: fn(),
    open: true,
    people: recordDialogCalendarPeople,
    slot: recordDialogCalendarSlot,
    timeZone: 'America/Sao_Paulo',
  },
  component: RecordDialogCalendar1,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Calendar/RecordDialogCalendar1',
} satisfies Meta<typeof RecordDialogCalendar1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogCalendar1',
}
