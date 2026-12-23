import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogTasks1 as RecordDialogTasks1Block } from '@tc96/blocks/application/record-dialog/tasks/record-dialog-tasks-1'
import { fn } from 'storybook/test'
import { recordDialogTaskOptions } from '../fixtures/record-dialog-tasks.ts'
import { RecordDialogTasks2 as RecordDialogTasks2Block } from '@tc96/blocks/application/record-dialog/tasks/record-dialog-tasks-2'

const meta = {
  component: RecordDialogTasks1Block,
  parameters: { layout: 'padded' },
  subcomponents: { RecordDialogTasks2: RecordDialogTasks2Block },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Dialog/Tasks',
} satisfies Meta<typeof RecordDialogTasks1Block>

export default meta

export const RecordDialogTasks1: StoryObj<typeof RecordDialogTasks1Block> = {
  args: {
    defaultValues: { status: 'todo', visibility: 'workspace' },
    onCreate: fn(),
    onOpenChange: fn(),
    onVisibleChange: fn(),
    open: true,
    options: recordDialogTaskOptions,
  },
  name: 'RecordDialogTasks1',
}

export const RecordDialogTasks2: StoryObj<typeof RecordDialogTasks2Block> = {
  args: {
    defaultValues: { status: 'todo', visibility: 'workspace' },
    onCreate: fn(),
    onOpenChange: fn(),
    onVisibleChange: fn(),
    open: true,
    options: recordDialogTaskOptions,
  },
  name: 'RecordDialogTasks2',
  render: (args) => <RecordDialogTasks2Block locale="pt-BR" {...args} />,
}
