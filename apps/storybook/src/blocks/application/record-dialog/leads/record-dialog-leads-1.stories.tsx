import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogLeads1 as RecordDialogLeads1Block } from '@tc96/blocks/application/record-dialog/leads/record-dialog-leads-1'
import { fn } from 'storybook/test'
import { recordDialogLeads1People } from '../fixtures/record-dialog-leads-1.ts'
import { recordDialogLeads1PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/leads/record-dialog-leads-1.ts'

const meta = {
  args: {
    ...recordDialogLeads1PtBr,
    labels: { ...recordDialogLeads1PtBr.labels, titleAncestor: 'Leads' },
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    people: recordDialogLeads1People,
  },
  component: RecordDialogLeads1Block,
  parameters: { layout: 'padded' },
  title: 'Blocks/Application/Record Dialog/Leads',
} satisfies Meta<typeof RecordDialogLeads1Block>

export default meta

type Story = StoryObj<typeof meta>

export const RecordDialogLeads1: Story = {
  name: 'RecordDialogLeads1',
}
