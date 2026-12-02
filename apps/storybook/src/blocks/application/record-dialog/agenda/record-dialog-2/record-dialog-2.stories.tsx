import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialog2 } from '@tc96/ui/blocks/application/record-dialog/record-dialog-2'
import { fn } from 'storybook/test'
import {
  recordDialog2People,
  recordDialog2Slot,
} from '../../fixtures/record-dialog-2.ts'

const meta = {
  args: {
    labels: { titleAncestor: 'Calendário' },
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    people: recordDialog2People,
    slot: recordDialog2Slot,
  },
  component: RecordDialog2,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Agenda/RecordDialog2',
} satisfies Meta<typeof RecordDialog2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialog2',
}
