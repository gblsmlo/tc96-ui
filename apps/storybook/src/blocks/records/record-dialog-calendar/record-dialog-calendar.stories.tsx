import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogCalendar1 as RecordDialogCalendar1Block } from '@tc96/blocks/records/record-dialog-calendar/record-dialog-calendar-1'
import { fn } from 'storybook/test'
import {
  recordDialogCalendarPeople,
  recordDialogCalendarSlot,
} from '../fixtures/record-dialog-calendar.ts'
import { recordDialogCalendar1PtBr } from './fixtures/record-dialog-calendar-1-texts.ts'

const meta = {
  args: {
    ...recordDialogCalendar1PtBr,
    locale: 'pt-BR',
    onCreate: fn(),
    onOpenChange: fn(),
    onVisibleChange: fn(),
    open: true,
    people: recordDialogCalendarPeople,
    slot: recordDialogCalendarSlot,
    timeZone: 'America/Sao_Paulo',
  },
  component: RecordDialogCalendar1Block,
  id: 'blocks-records-calendar-dialog',
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Calendar',
} satisfies Meta<typeof RecordDialogCalendar1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordDialogCalendar1: Story = {
  name: 'RecordDialogCalendar1',
}
