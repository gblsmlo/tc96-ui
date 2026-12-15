import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogDocument1 } from '@tc96/blocks/application/record-dialog/record-dialog-document-1'
import { fn } from 'storybook/test'
import { recordDialogDocumentNoteOptions } from '../fixtures/record-dialog-document.ts'

const meta = {
  args: {
    onSave: fn(),
    onOpenChange: fn(),
    open: true,
    options: recordDialogDocumentNoteOptions,
    titleAncestor: 'Helena Duarte',
  },
  component: RecordDialogDocument1,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Documents/RecordDialogDocument1',
} satisfies Meta<typeof RecordDialogDocument1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogDocument1',
}
