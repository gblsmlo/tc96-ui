import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogLeads1 as RecordDialogLeads1Block } from '@tc96/blocks/records/record-dialog'
import { fn } from 'storybook/test'
import { recordDialogPeople } from '../fixtures/record-dialog-people.ts'
import { recordDialogLeads1Schema } from '@tc96/blocks/records/record-dialog-leads/record-dialog-leads-1'
import { withTexts } from '@tc96/core/texts'
import { recordDialogLeads1Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-leads'

const meta = {
  args: {
    schema: withTexts(recordDialogLeads1Schema, recordDialogLeads1Texts),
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
