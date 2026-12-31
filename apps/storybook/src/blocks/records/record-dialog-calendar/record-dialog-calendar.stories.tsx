import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogCalendar1 as RecordDialogCalendar1Block } from '@tc96/blocks/records/record-dialog'
import { fn } from 'storybook/test'
import {
  recordDialogCalendarPeople,
  recordDialogCalendarSlot,
} from '../fixtures/record-dialog-calendar.ts'
import {
  recordDialogCalendar1DisplayLabels,
  recordDialogCalendar1Labels,
  recordDialogCalendar1Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-calendar'
import { recordDialogCalendar1Schema } from '@tc96/blocks/records/record-dialog-calendar/record-dialog-calendar-1'
import { withTexts } from '@tc96/core/texts'

const meta = {
  args: {
    displayLabels: recordDialogCalendar1DisplayLabels,
    labels: recordDialogCalendar1Labels,
    schema: withTexts(recordDialogCalendar1Schema, recordDialogCalendar1Texts),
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
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
} satisfies Meta<typeof RecordDialogCalendar1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordDialogCalendar1: Story = {
  name: 'RecordDialogCalendar1',
}
