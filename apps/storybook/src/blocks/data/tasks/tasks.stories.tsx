import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tasks } from '@tc96/ui/blocks/data/tasks'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  createOptions,
  savedViews,
  tasksArgs,
  tasksLabelsPtBR,
} from './fixtures/tasks.ts'

const pageSize = 6

const meta = {
  args: {
    ...tasksArgs,
    groupBy: 'priority',
    labels: tasksLabelsPtBR,
    mode: 'list',
    onCreate: fn(),
    onPageChange: fn(),
    onSavePreference: fn(),
    onSavedViewSelect: fn(),
    page: 1,
    pageCount: Math.ceil(tasksArgs.tasks.length / pageSize),
    pageSize,
    savedViewId: null,
    savedViews,
    tasks: tasksArgs.tasks.slice(0, pageSize),
    total: tasksArgs.tasks.length,
  },
  component: Tasks,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Tasks',
} satisfies Meta<typeof Tasks>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Tasks',
}

export const Kanban: Story = {
  args: { mode: 'kanban', tasks: tasksArgs.tasks },
}

export const Table: Story = {
  args: { mode: 'datatable' },
}

export const CreateMenu: Story = {
  args: { createOptions },
}

export const CreateFromMenu: Story = {
  args: { createOptions },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('navigation', { name: 'Paginação de tarefas' }),
    ).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Nova tarefa' }))
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(
      await body.findByRole('menuitem', { name: 'Checklist' }),
    )
    await expect(args.onCreate).toHaveBeenCalledWith('checklist')
  },
  tags: ['!dev', '!autodocs'],
}
