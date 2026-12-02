import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tasks4, tasksTableModes } from '@tc96/ui/blocks/data/tasks/tasks-4'
import { fn } from 'storybook/test'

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
  },
  component: Tasks4,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Tasks/Tasks4',
} satisfies Meta<typeof Tasks4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Tasks4',
}
