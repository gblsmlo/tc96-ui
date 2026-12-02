import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tasks2, tasksTableModes } from '@tc96/ui/blocks/data/tasks/tasks-2'
import { fn } from 'storybook/test'
import { tasksArgs } from '../fixtures/tasks-args.ts'
import {
  tasksLabelsPtBR,
  tasksSavePreferencePtBR,
} from '../fixtures/tasks-labels.ts'
import { savedViews } from '../fixtures/tasks-shared.ts'

const meta = {
  args: {
    ...tasksArgs,
    groupBy: 'priority',
    labels: {
      ...tasksLabelsPtBR,
      create: 'Nova tarefa',
      savePreference: tasksSavePreferencePtBR,
      title: 'Todas as tarefas',
    },
    mode: 'datatable',
    modes: [...tasksTableModes],
    onCreate: fn(),
    onSavedViewSelect: fn(),
    savedViewId: null,
    savedViews,
  },
  component: Tasks2,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Tasks/Tasks2',
} satisfies Meta<typeof Tasks2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Tasks2',
}
