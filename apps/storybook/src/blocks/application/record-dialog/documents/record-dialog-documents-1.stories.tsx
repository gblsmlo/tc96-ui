import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogDocuments1 } from '@tc96/blocks/application/record-dialog/documents/record-dialog-documents-1'
import { fn } from 'storybook/test'
import { recordDialogDocumentNoteOptions } from '../fixtures/record-dialog-documents.ts'

const meta = {
  args: {
    onSave: fn(),
    onOpenChange: fn(),
    open: true,
    options: recordDialogDocumentNoteOptions,
    titleAncestor: 'Acme',
  },
  component: RecordDialogDocuments1,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Documents/RecordDialogDocuments1',
} satisfies Meta<typeof RecordDialogDocuments1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogDocuments1',
}
