import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordDialogTasks1 as RecordDialogTasks1Block } from '@tc96/blocks/records/record-dialog'
import { fn } from 'storybook/test'
import { recordDialogTaskOptions } from '../fixtures/record-dialog-tasks.ts'
import { recordDialogTasks1PtBr } from './fixtures/record-dialog-tasks-1-texts.ts'

const meta = {
  component: RecordDialogTasks1Block,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
} satisfies Meta<typeof RecordDialogTasks1Block>

export default meta

export const RecordDialogTasks1: StoryObj<typeof RecordDialogTasks1Block> = {
  args: {
    ...recordDialogTasks1PtBr,
    defaultValues: { status: 'todo', visibility: 'workspace' },
    onCreate: fn(),
    onOpenChange: fn(),
    onVisibleChange: fn(),
    open: true,
    options: recordDialogTaskOptions,
  },
  name: 'RecordDialogTasks1',
}
