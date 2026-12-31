import { recordDialogTasks1DisplayLabels } from '@tc96/locales/pt-BR/blocks/records/record-dialog-tasks'
import { RecordDialogForm } from '@tc96/patterns'
import { visibilityIcons } from '@tc96/primitives/lib/vocabulary'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  taskAssignees,
  taskProjects,
  taskSchema,
  taskTags,
} from './fixtures/record-dialog-tasks-1.ts'

/** The dialog that creates a task. */
const meta = preview.meta({
  args: { variant: 'plain' },
  component: RecordDialogForm,
  parameters: { controls: { disable: true }, layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
})

/** For a new task with the status, the assignees and the priority on screen, and the other properties in a menu. */
export const RecordDialogTasks1 = meta.story({
  args: {
    defaultValues: { status: 'todo', visibility: 'workspace' },
    displayLabels: recordDialogTasks1DisplayLabels,
    icons: visibilityIcons,
    layout: 'row',
    onCreate: fn(),
    onOpenChange: fn(),
    onVisibleChange: fn(),
    open: true,
    options: {
      assigneeIds: taskAssignees,
      kindId: taskProjects,
      tagIds: taskTags,
    },
    schema: taskSchema,
  },
  name: 'RecordDialogTasks1',
})
