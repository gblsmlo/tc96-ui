import type { Meta, StoryObj } from '@storybook/react-vite'
import { Projects } from '@tc96/ui/blocks/data/projects'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { mountsOnce } from '../../../test-utils/mounts-once.tsx'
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

const openMenu = async (canvasElement: HTMLElement, name: string) => {
  await userEvent.click(within(canvasElement).getByRole('button', { name }))
  return within(await screen.findByRole('menu'))
}

const closeMenu = async () => {
  while (screen.queryAllByRole('menu').length > 0) {
    const open = screen.queryAllByRole('menu').length
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryAllByRole('menu').length).toBeLessThan(open),
    )
  }
}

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

export const TasksDisplayMenuFiltersByStatus: Story = {
  args: { ...Tasks.args },
  play: async ({ args, canvasElement }) => {
    if (args.context !== 'tasks') return
    const statusSpy = args.onStatusFilterChange
    if (!statusSpy) throw new Error('The story needs onStatusFilterChange.')
    const menu = await openMenu(canvasElement, 'Exibição')
    await userEvent.click(menu.getByRole('menuitem', { name: /^Status/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'A fazer' }),
    )
    await expect(statusSpy).toHaveBeenLastCalledWith('todo')
    await closeMenu()

    await openMenu(canvasElement, 'Exibição (1)')
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Limpar filtros' }),
    )
    await expect(statusSpy).toHaveBeenLastCalledWith(null)
    await closeMenu()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const TasksDisplayMenuKanbanGrouping: Story = {
  args: { ...Tasks.args, mode: 'kanban' },
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement, 'Exibição')
    await userEvent.click(menu.getByRole('menuitem', { name: /^Agrupamento/ }))
    await screen.findByRole('menuitemradio', { name: 'Prioridade' })
    const submenu = within(screen.getAllByRole('menu').at(-1) as HTMLElement)
    await expect(
      submenu.getAllByRole('menuitemradio').map((item) => item.textContent),
    ).toEqual(['Status', 'Prioridade'])
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const QueueDisplayMenuToggleSubtasks: Story = {
  args: { onShowSubtasksChange: fn() },
  play: async ({ args, canvasElement }) => {
    if (args.context !== 'queue') return
    const subtasksSpy = args.onShowSubtasksChange
    if (!subtasksSpy) throw new Error('The story needs onShowSubtasksChange.')
    await openMenu(canvasElement, 'Configurações')
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', {
        name: 'Mostrar subtarefas',
      }),
    )
    await expect(subtasksSpy).toHaveBeenLastCalledWith(false)
    await closeMenu()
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

export const QueueDisplayMenuFiltersByPriority: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const rowCount = canvas.getAllByRole('row').length
    const menu = await openMenu(canvasElement, 'Configurações')
    await userEvent.click(menu.getByRole('menuitem', { name: /^Prioridade/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Baixa' }),
    )
    await closeMenu()
    await expect(
      canvas.getByRole('button', { name: 'Configurações (1)' }),
    ).toBeVisible()
    await waitFor(() =>
      expect(canvas.getAllByRole('row').length).toBeLessThan(rowCount),
    )

    await openMenu(canvasElement, 'Configurações (1)')
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Limpar filtros' }),
    )
    await closeMenu()
    await expect(
      canvas.getByRole('button', { name: 'Configurações' }),
    ).toBeVisible()
    await waitFor(() =>
      expect(canvas.getAllByRole('row')).toHaveLength(rowCount),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const QueueDisplayMenuSortsAndHidesColumns: Story = {
  args: { onSortChange: fn() },
  play: async ({ args, canvasElement }) => {
    if (args.context !== 'queue') return
    const sortSpy = args.onSortChange
    if (!sortSpy) throw new Error('The story needs onSortChange.')
    const menu = await openMenu(canvasElement, 'Configurações')
    await userEvent.click(menu.getByRole('menuitem', { name: /^Ordenação/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Tarefa: decrescente' }),
    )
    await expect(sortSpy).toHaveBeenCalled()
    await closeMenu()

    const canvas = within(canvasElement)
    await expect(
      canvas.getAllByRole('columnheader', { name: /Prioridade/ }),
    ).not.toHaveLength(0)
    await openMenu(canvasElement, 'Configurações')
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Prioridade' }),
    )
    await closeMenu()
    await waitFor(() =>
      expect(
        canvas.queryAllByRole('columnheader', { name: /Prioridade/ }),
      ).toHaveLength(0),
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

export const TasksMountOnceInTheTable: Story = {
  args: { ...Tasks.args, mode: 'table' },
  ...mountsOnce(
    { pending: true, tasks: [], total: 0 },
    {
      footer: true,
      mode: 'table',
      recordText: firstTask.title,
    },
  ),
}

export const TasksMountOnceInTheKanban: Story = {
  args: { ...Tasks.args, mode: 'kanban' },
  ...mountsOnce(
    { pending: true, tasks: [], total: 0 },
    {
      footer: false,
      mode: 'kanban',
      recordText: firstTask.title,
    },
  ),
}
