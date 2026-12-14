import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogNote1 } from '@tc96/blocks/application/record-dialog/record-dialog-note-1'
import { fn } from 'storybook/test'
import { recordDialogNoteOptions } from '../fixtures/record-dialog-note.ts'

const meta = {
  args: {
    onSave: fn(),
    onOpenChange: fn(),
    open: true,
    options: recordDialogNoteOptions,
    titleAncestor: 'Helena Duarte',
  },
  component: RecordDialogNote1,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Notes/RecordDialogNote1',
} satisfies Meta<typeof RecordDialogNote1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogNote1',
}
