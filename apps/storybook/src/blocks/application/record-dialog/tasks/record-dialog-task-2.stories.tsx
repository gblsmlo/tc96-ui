import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogTask2 } from '@tc96/blocks/application/record-dialog/record-dialog-task-2'
import { fn } from 'storybook/test'
import { recordDialogTaskOptions } from '../fixtures/record-dialog-task.ts'

const meta = {
  args: {
    defaultValues: { status: 'todo', visibility: 'workspace' },
    onCreate: fn(),
    onOpenChange: fn(),
    onVisibleChange: fn(),
    open: true,
    options: recordDialogTaskOptions,
  },
  component: RecordDialogTask2,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Tasks/RecordDialogTask2',
} satisfies Meta<typeof RecordDialogTask2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogTask2',
}
