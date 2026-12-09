import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tasks } from '@tc96/ui/blocks/data/tasks'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { mountsOnce } from '../../../test-utils/mounts-once.tsx'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  expectSkeletonWhilePending,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import {
  createOptions,
  savedViews,
  tasksArgs,
  tasksLabelsPtBR,
} from './fixtures/tasks.ts'

const pageSize = 6

const openDisplayMenu = async (
  canvasElement: HTMLElement,
  name = 'Visualização',
) => {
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
  name: 'List',
}

export const Kanban: Story = {
  args: { mode: 'kanban', tasks: tasksArgs.tasks },
}

export const Table: Story = {
  args: { mode: 'datatable' },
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

export const DisplayMenuFiltersByStatus: Story = {
  play: async ({ args, canvasElement }) => {
    const statusSpy = args.onStatusFilterChange
    if (!statusSpy) throw new Error('The story needs onStatusFilterChange.')
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Status/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'A fazer' }),
    )
    await expect(statusSpy).toHaveBeenLastCalledWith('todo')
    await closeMenu()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Visualização (1)' }),
    ).toBeVisible()

    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Visualização (1)' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Limpar filtros' }),
    )
    await expect(statusSpy).toHaveBeenLastCalledWith(null)
    await closeMenu()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Visualização' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuToggleColumn: Story = {
  play: async ({ args, canvasElement }) => {
    const columnsSpy = args.onVisibleColumnsChange
    if (!columnsSpy) throw new Error('The story needs onVisibleColumnsChange.')
    await openDisplayMenu(canvasElement)
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Projeto' }),
    )
    await expect(columnsSpy).toHaveBeenCalled()
    const next = columnsSpy.mock.lastCall?.[0] ?? []
    await expect(next).not.toContain('kind')
    await expect(next).toContain('priority')
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuKanbanGroupsByPriorityOrStatus: Story = {
  args: { mode: 'kanban', tasks: tasksArgs.tasks },
  play: async ({ canvasElement }) => {
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Agrupamento/ }))
    await screen.findByRole('menuitemradio', { name: 'Prioridade' })
    const submenu = within(screen.getAllByRole('menu').at(-1) as HTMLElement)
    await expect(
      submenu.getAllByRole('menuitemradio').map((item) => item.textContent),
    ).toEqual(['Prioridade', 'Status'])
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

const [firstTask] = tasksArgs.tasks

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: { pending: true, selectedIds: [firstTask.id] },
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

export const PendingShowsSkeleton: Story = {
  args: { pending: true, tasks: [], total: 0 },
  play: async ({ canvasElement }) => {
    await expectSkeletonWhilePending(canvasElement)
  },
  tags: ['!dev', '!autodocs'],
}

export const MountsOnceInTheList: Story = {
  args: { mode: 'list' },
  ...mountsOnce(
    { pending: true, tasks: [], total: 0 },
    {
      footer: true,
      header: true,
      mode: 'list',
      recordText: firstTask.title,
    },
  ),
}

export const MountsOnceInTheTable: Story = {
  args: { mode: 'datatable' },
  ...mountsOnce(
    { pending: true, tasks: [], total: 0 },
    {
      footer: true,
      mode: 'table',
      recordText: firstTask.title,
    },
  ),
}

export const MountsOnceInTheKanban: Story = {
  args: { mode: 'kanban', tasks: tasksArgs.tasks },
  ...mountsOnce(
    { pending: true, tasks: [], total: 0 },
    {
      footer: false,
      mode: 'kanban',
      recordText: firstTask.title,
    },
  ),
}
