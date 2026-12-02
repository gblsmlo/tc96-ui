import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialog1 } from '@tc96/ui/blocks/application/record-dialog/record-dialog-1'
import { fn } from 'storybook/test'
import {
  recordDialog1People,
  recordDialog1Slot,
} from '../../fixtures/record-dialog-1.ts'

const meta = {
  args: {
    labels: { titleAncestor: 'Calendário' },
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    people: recordDialog1People,
    slot: recordDialog1Slot,
  },
  component: RecordDialog1,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Agenda/RecordDialog1',
} satisfies Meta<typeof RecordDialog1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialog1',
}
