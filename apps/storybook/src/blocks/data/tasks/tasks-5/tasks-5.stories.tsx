import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tasks5, tasksTableModes } from '@tc96/ui/blocks/data/tasks/tasks-5'
import { fn } from 'storybook/test'
import { createOptions } from '../fixtures/tasks-5.ts'
import { tasksArgs } from '../fixtures/tasks-args.ts'
import { tasksLabelsPtBR } from '../fixtures/tasks-labels.ts'

const meta = {
  args: {
    ...tasksArgs,
    groupBy: 'priority',
    labels: {
      ...tasksLabelsPtBR,
      create: 'Nova tarefa',
      description:
        'Acompanhe prazos, prioridades e responsáveis de cada tarefa.',
      title: 'Todas as tarefas',
    },
    mode: 'datatable',
    modes: [...tasksTableModes],
    onCreate: fn(),
    createOptions,
  },
  component: Tasks5,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Tasks/Tasks5',
} satisfies Meta<typeof Tasks5>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Tasks5',
}
