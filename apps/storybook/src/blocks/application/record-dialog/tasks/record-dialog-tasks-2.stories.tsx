import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogTasks2 } from '@tc96/blocks/application/record-dialog/tasks/record-dialog-tasks-2'
import { fn } from 'storybook/test'
import { recordDialogTaskOptions } from '../fixtures/record-dialog-tasks.ts'

const meta = {
  args: {
    defaultValues: { status: 'todo', visibility: 'workspace' },
    onCreate: fn(),
    onOpenChange: fn(),
    onVisibleChange: fn(),
    open: true,
    options: recordDialogTaskOptions,
  },
  component: RecordDialogTasks2,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Tasks/RecordDialogTasks2',
} satisfies Meta<typeof RecordDialogTasks2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordDialogTasks2',
}
