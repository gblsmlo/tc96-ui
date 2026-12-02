import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tasks1, tasksModes } from '@tc96/ui/blocks/data/tasks/tasks-1'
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
    mode: 'list',
    modes: [...tasksModes],
    onCreate: fn(),
    onSavedViewSelect: fn(),
    savedViewId: null,
    savedViews,
  },
  component: Tasks1,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Tasks/Tasks1',
} satisfies Meta<typeof Tasks1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Tasks1',
}
