import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogDocuments2 } from '@tc96/blocks/application/record-dialog/documents/record-dialog-documents-2'
import { fn } from 'storybook/test'

const meta = {
  args: {
    onSave: fn(),
    onOpenChange: fn(),
    open: true,
    titleAncestor: 'Acme',
  },
  component: RecordDialogDocuments2,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Documents/RecordDialogDocuments2',
} satisfies Meta<typeof RecordDialogDocuments2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogDocuments2',
}
