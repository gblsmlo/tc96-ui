import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogLeads1 as RecordDialogLeads1Block } from '@tc96/blocks/records/record-dialog'
import { fn } from 'storybook/test'
import { recordDialogPeople } from '../fixtures/record-dialog-people.ts'
import { recordDialogLeads1PtBr } from './fixtures/record-dialog-leads-1-texts.ts'

const meta = {
  args: {
    ...recordDialogLeads1PtBr,
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    options: { ownerId: recordDialogPeople },
  },
  component: RecordDialogLeads1Block,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
} satisfies Meta<typeof RecordDialogLeads1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordDialogLeads1: Story = {
  name: 'RecordDialogLeads1',
}
