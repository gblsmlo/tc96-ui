import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogAgenda1 } from '@tc96/blocks/application/record-dialog/record-dialog-agenda-1'
import { fn } from 'storybook/test'
import {
  recordDialogAgendaPeople,
  recordDialogAgendaSlot,
} from '../fixtures/record-dialog-agenda.ts'

const meta = {
  args: {
    onCreate: fn(),
    onOpenChange: fn(),
    onVisibleChange: fn(),
    open: true,
    people: recordDialogAgendaPeople,
    slot: recordDialogAgendaSlot,
    timeZone: 'America/Sao_Paulo',
  },
  component: RecordDialogAgenda1,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Agenda/RecordDialogAgenda1',
} satisfies Meta<typeof RecordDialogAgenda1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogAgenda1',
}
