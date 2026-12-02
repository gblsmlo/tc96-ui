import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tasks3, tasksModes } from '@tc96/ui/blocks/data/tasks/tasks-3'
import { fn } from 'storybook/test'

import { tasksArgs } from '../fixtures/tasks-args.ts'
import { tasksLabelsPtBR } from '../fixtures/tasks-labels.ts'

const pageSize = 6

const meta = {
  args: {
    ...tasksArgs,
    groupBy: null,
    labels: {
      ...tasksLabelsPtBR,
      create: 'Nova tarefa',
      description:
        'Acompanhe prazos, prioridades e responsáveis de cada tarefa.',
      pageRange: (first: number, last: number, total: number) =>
        total === 0 ? '0 de 0' : `${first}–${last} de ${total}`,
      pagination: 'Paginação de tarefas',
      paginationButtons: {
        first: 'Primeira página',
        last: 'Última página',
        next: 'Próxima página',
        previous: 'Página anterior',
      },
      title: 'Tarefas',
    },
    mode: 'list',
    modes: [...tasksModes],
    onCreate: fn(),
    onPageChange: fn(),
    page: 1,
    pageCount: Math.ceil(tasksArgs.tasks.length / pageSize),
    pageSize,
    tasks: tasksArgs.tasks.slice(0, pageSize),
    total: tasksArgs.tasks.length,
  },
  component: Tasks3,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Tasks/Tasks3',
} satisfies Meta<typeof Tasks3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Tasks3',
}
