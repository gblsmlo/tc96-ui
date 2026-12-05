import type { Meta, StoryObj } from '@storybook/react-vite'
import { Projects } from '@tc96/ui/blocks/data/projects'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import {
  assignees,
  pageSize,
  queueExpanded,
  queueTasks,
  savedViews,
  tags,
  tasks,
  types,
} from './fixtures/projects.ts'

const active = tasks.filter((task) => !task.archived)

const meta = {
  args: {
    context: 'queue',
    expanded: queueExpanded,
    onRetry: fn(),
    tasks: queueTasks,
  },
  component: Projects,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Projects',
} satisfies Meta<typeof Projects>

export default meta

type Story = StoryObj<typeof Projects>

export const Default: Story = {
  name: 'Projects',
}

export const Tasks: Story = {
  args: {
    assignees,
    context: 'tasks',
    expanded: {},
    labels: { create: 'Nova tarefa', title: 'Tarefas' },
    mode: 'table',
    onAssigneeChange: fn(),
    onAssigneeFilterChange: fn(),
    onBulkArchive: fn(),
    onBulkAssigneeChange: fn(),
    onBulkPriorityChange: fn(),
    onBulkStatusChange: fn(),
    onBulkTypeChange: fn(),
    onCollapsedGroupIdsChange: fn(),
    onCreate: fn(),
    onDueChange: fn(),
    onExpandedChange: fn(),
    onGroupByChange: fn(),
    onModeChange: fn(),
    onOpen: fn(),
    onPageChange: fn(),
    onPriorityChange: fn(),
    onRetry: fn(),
    onSavedViewChange: fn(),
    onSavedViewCreate: fn(),
    onSavePreference: fn(),
    onSearchChange: fn(),
    onSelectedIdsChange: fn(),
    onSortChange: fn(),
    onStartChange: fn(),
    onStatusChange: fn(),
    onStatusFilterChange: fn(),
    onTagFilterChange: fn(),
    onTagsChange: fn(),
    onTypeChange: fn(),
    page: 1,
    pageCount: Math.ceil(active.length / pageSize),
    pageSize,
    savedViews,
    selectedIds: [],
    tags,
    tasks: active.slice(0, pageSize),
    total: active.length,
    types,
  },
}

export const QueueTabs: Story = {
  args: { onViewChange: fn() },
  play: async ({ args, canvasElement }) => {
    if (args.context !== 'queue') return
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('tab', { name: /Backlog/ }))
    await expect(args.onViewChange).toHaveBeenCalledWith('backlog')
  },
  tags: ['!dev', '!autodocs'],
}

const [firstTask] = active

export const TasksReloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: {
    ...Tasks.args,
    pending: true,
    selectedIds: [firstTask.id],
  },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstTask.title,
      'Carregando tarefas',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações das tarefas selecionadas',
      'Limpar seleção',
    )
  },
  tags: ['!dev', '!autodocs'],
}

const [firstQueueTask] = queueTasks

export const QueueReloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: { pending: true },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstQueueTask.title,
      'Carregando tarefas',
    )
  },
  tags: ['!dev', '!autodocs'],
}
