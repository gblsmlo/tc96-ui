import type { Meta, StoryObj } from '@storybook/react-vite'
import { Projects, type ProjectsProps } from '@tc96/blocks/data/projects'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { mountsOnce } from '../../../test-utils/mounts-once.tsx'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import {
  assignees,
  pageSize,
  queueExpandedIds,
  queueTasks,
  queueViewCounts,
  savedViews,
  tags,
  tasks,
  types,
} from './fixtures/projects.ts'
import { projectsQueueDefinitionPtBr } from './fixtures/projects-queue-definition-texts.ts'
import { projectsTasksDefinitionPtBr } from './fixtures/projects-tasks-definition-texts.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { projectTasksResource, queueResource } from './fixtures/projects-api.ts'
import { savedPreferenceStory } from '../shared/saved-preference.tsx'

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

const lastChange = (spy: unknown) =>
  (spy as ReturnType<typeof fn>).mock.lastCall?.[1]

const meta = {
  args: {
    context: 'queue',
    definition: projectsQueueDefinitionPtBr,
    defaultState: { expandedIds: queueExpandedIds },
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(queueTasks.length / pageSize),
    records: queueTasks.slice(0, pageSize),
    search: '',
    total: queueTasks.length,
  },
  component: metaComponent<ProjectsProps>(Projects),
  parameters: {
    docs: {
      usage: `
import { Projects } from '@tc96/blocks/data/projects'

export function QueueScreen({ tasks, total, state, onStateChange, onAction }) {
  return (
    <Projects
      context="queue"
      onAction={onAction}
      onStateChange={onStateChange}
      pageCount={Math.ceil(total / state.pageSize)}
      records={tasks}
      state={state}
      total={total}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  render: (args) => <Projects<undefined> locale="pt-BR" {...args} />,
  title: 'Blocks/Data/Projects',
} satisfies Meta<ProjectsProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  ...storedStory(queueResource),
  name: 'Projects',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Projects}
      expandedIds={queueExpandedIds}
      resource={queueResource}
    />
  ),
}

const tasksArgs = {
  catalogs: { people: assignees, tags, types },
  context: 'tasks',
  definition: projectsTasksDefinitionPtBr,
  defaultState: {},
  pageCount: Math.ceil(active.length / pageSize),
  records: active.slice(0, pageSize),
  savedViews,
  search: '',
  total: active.length,
} as const

export const Tasks: Story = {
  ...storedStory(projectTasksResource),
  args: tasksArgs,
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Projects}
      resource={projectTasksResource}
    />
  ),
}

const [firstQueueTask] = queueTasks
const collapsedQueueTask = queueTasks.find(
  (task) => task.subtasks && !queueExpandedIds.includes(task.id),
)

export const QueueTabs: Story = {
  args: { view: 'all', viewCounts: queueViewCounts },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('tab', { name: /Backlog/ }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'view',
      payload: 'backlog',
      type: 'event',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const QueueExpandReportsOnce: Story = {
  play: async ({ args, canvasElement }) => {
    if (!collapsedQueueTask) throw new Error('The fixture needs a sub-task.')
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: `Expandir subtarefas de ${collapsedQueueTask.title}`,
      }),
    )
    await expect(args.onStateChange).toHaveBeenCalledOnce()
    await expect(lastChange(args.onStateChange)).toEqual({
      expanded: true,
      id: collapsedQueueTask.id,
      type: 'expand',
    })
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const QueueDisplayMenuToggleSubtasks: Story = {
  play: async ({ args, canvasElement }) => {
    await openMenu(canvasElement, 'Configurações')
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', {
        name: 'Mostrar subtarefas',
      }),
    )
    await expect(lastChange(args.onStateChange)).toEqual({
      showSubRecords: false,
      type: 'showSubRecords',
    })
    await closeMenu()
    await waitFor(() =>
      expect(
        within(canvasElement).queryByText(
          firstQueueTask.subtasks?.[0]?.title ?? '',
        ),
      ).toBeNull(),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const QueueDisplayMenuFiltersByPriority: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const menu = await openMenu(canvasElement, 'Configurações')
    await userEvent.click(menu.getByRole('menuitem', { name: /^Prioridade/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Baixa' }),
    )
    await expect(lastChange(args.onStateChange)).toEqual({
      filter: 'priority',
      type: 'filter',
      value: 'low',
    })
    await closeMenu()
    await expect(
      canvas.getByRole('button', { name: 'Configurações (1)' }),
    ).toBeVisible()

    await openMenu(canvasElement, 'Configurações (1)')
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Limpar filtros' }),
    )
    await expect(lastChange(args.onStateChange)).toEqual({
      type: 'clearFilters',
    })
    await closeMenu()
    await expect(
      canvas.getByRole('button', { name: 'Configurações' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const QueueDisplayMenuSortsAndHidesColumns: Story = {
  play: async ({ args, canvasElement }) => {
    const menu = await openMenu(canvasElement, 'Configurações')
    await userEvent.click(menu.getByRole('menuitem', { name: /^Ordenação/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Prioridade' }),
    )
    await expect(lastChange(args.onStateChange)).toEqual({
      sort: { direction: 'asc', id: 'priority' },
      type: 'sort',
    })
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

export const QueueSearchReportsTheEvent: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.type(
      within(canvasElement).getByRole('searchbox', { name: 'Buscar tarefas' }),
      'a{Enter}',
    )
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'search',
      payload: 'a',
      type: 'event',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const QueuePaginationReportsThePage: Story = {
  args: {
    defaultState: { pageSize: 10 },
    pageCount: 2,
    records: queueTasks.slice(0, 10),
  },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Próxima página' }),
    )
    await expect(args.onStateChange).toHaveBeenCalledOnce()
    await expect(lastChange(args.onStateChange)).toEqual({
      page: 2,
      type: 'page',
    })
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const QueuePageSizeReportsTheChange: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('combobox', {
        name: 'Linhas por página',
      }),
    )
    await userEvent.click(await screen.findByRole('option', { name: '10' }))
    await expect(args.onStateChange).toHaveBeenCalledOnce()
    await expect(lastChange(args.onStateChange)).toEqual({
      pageSize: 10,
      type: 'pageSize',
    })
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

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

const [firstTask] = active

export const TasksDisplayMenuFiltersByStatus: Story = {
  args: tasksArgs,
  play: async ({ args, canvasElement }) => {
    const menu = await openMenu(canvasElement, 'Exibição')
    await userEvent.click(menu.getByRole('menuitem', { name: /^Status/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'A fazer' }),
    )
    await expect(lastChange(args.onStateChange)).toEqual({
      filter: 'status',
      type: 'filter',
      value: 'todo',
    })
    await closeMenu()

    await openMenu(canvasElement, 'Exibição (1)')
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Limpar filtros' }),
    )
    await expect(lastChange(args.onStateChange)).toEqual({
      type: 'clearFilters',
    })
    await closeMenu()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const TasksDisplayMenuKanbanGrouping: Story = {
  args: { ...tasksArgs, defaultState: { layout: 'kanban' } },
  play: async ({ canvasElement }) => {
    const menu = await openMenu(canvasElement, 'Exibição')
    await userEvent.click(menu.getByRole('menuitem', { name: /^Agrupamento/ }))
    await screen.findByRole('menuitemradio', { name: 'Prioridade' })
    const submenu = within(screen.getAllByRole('menu').at(-1) as HTMLElement)
    await expect(
      submenu.getAllByRole('menuitemradio').map((item) => item.textContent),
    ).toEqual(['Nenhum', 'Status', 'Prioridade', 'Responsável'])
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const TasksSelectionRunsComplete: Story = {
  args: tasksArgs,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('checkbox', { name: `Selecionar ${firstTask.title}` }),
    )
    const bar = await canvas.findByRole('toolbar', {
      name: 'Ações das tarefas selecionadas',
    })
    await userEvent.click(
      within(bar).getByRole('button', { name: 'Concluídas' }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      action: 'complete',
      ids: [firstTask.id],
      type: 'run',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const TasksSubtasksAreNotSelectable: Story = {
  args: tasksArgs,
  play: async ({ canvasElement }) => {
    const subtask = firstTask.subtasks?.[0]
    if (!subtask) throw new Error('The fixture needs a sub-task.')
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', {
        name: `Expandir subtarefas de ${firstTask.title}`,
      }),
    )
    await expect(
      await canvas.findByRole('checkbox', {
        name: `Selecionar ${subtask.title}`,
      }),
    ).toHaveAttribute('aria-disabled', 'true')
  },
  tags: ['!dev', '!autodocs'],
}

export const TasksSearchReportsTheEvent: Story = {
  args: tasksArgs,
  play: async ({ args, canvasElement }) => {
    await userEvent.type(
      within(canvasElement).getByRole('searchbox', { name: 'Buscar tarefas' }),
      'reunião{Enter}',
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'search',
      payload: 'reunião',
      type: 'event',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const TasksReloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: {
    ...tasksArgs,
    defaultState: { selectedIds: [firstTask.id] },
    pending: true,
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

const pendingArgs = { pending: true, records: [], total: 0 }

export const TasksMountOnceInTheTable: Story = {
  args: { ...tasksArgs, locale: 'pt-BR' },
  ...mountsOnce(pendingArgs, {
    footer: true,
    mode: 'table',
    recordText: firstTask.title,
  }),
  tags: ['!dev', '!autodocs'],
}

export const TasksKanbanLeavesOutTheGroupedField: Story = {
  args: {
    ...tasksArgs,
    defaultState: { groupBy: 'priority', layout: 'kanban' },
  },
  play: async ({ canvasElement }) => {
    const cards = await within(canvasElement).findAllByRole(
      'article',
      undefined,
      { timeout: 5000 },
    )
    for (const card of cards)
      await expect(
        [...card.querySelectorAll('[data-slot="kanban-card-field-label"]')].map(
          (label) => label.textContent,
        ),
      ).toEqual(['Vencimento', 'Tags'])
  },
  tags: ['!dev', '!autodocs'],
}

export const TasksMountOnceInTheKanban: Story = {
  args: { ...tasksArgs, locale: 'pt-BR', defaultState: { layout: 'kanban' } },
  ...mountsOnce(pendingArgs, {
    footer: false,
    mode: 'kanban',
    recordText: firstTask.title,
  }),
  tags: ['!dev', '!autodocs'],
}

export const QueueSavesThePreference: Story = savedPreferenceStory(
  queueResource,
  { pageSize: 50 },
  Default,
)
