import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Tasks,
  type TasksProps,
  type TasksTask,
  tasksDefinition,
  tasksParts,
  tasksPriorities,
} from '@tc96/blocks/data/tasks'
import { extendCollection } from '@tc96/patterns/collection/core'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { mountsOnce } from '../../../test-utils/mounts-once.tsx'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  expectSkeletonWhilePending,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import {
  kinds,
  now,
  people,
  savedViews,
  tags,
  tasksByDue,
} from './fixtures/tasks.ts'
import { TasksScreen } from './fixtures/tasks-screen.tsx'
import {
  tasks2,
  tasks2Kinds,
  tasks2People,
  tasks2Tags,
} from './fixtures/tasks2.ts'

const pageSize = 20

const firstPage = tasksByDue.slice(0, pageSize)

const priorityRank = (task: TasksTask) =>
  task.priority === null
    ? tasksPriorities.length
    : tasksPriorities.indexOf(task.priority)

// The table groups consecutive rows only, so the consumer orders the page by the grouping.
const tableArgs = {
  defaultState: { groupBy: 'priority', layout: 'datatable' },
  records: [...firstPage].sort((a, b) => priorityRank(a) - priorityRank(b)),
} satisfies Partial<TasksProps>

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
    catalogs: { kinds, people },
    defaultState: { groupBy: null, layout: 'list' },
    now,
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(tasksByDue.length / pageSize),
    pageSize,
    records: firstPage,
    savedViews,
    tags,
    total: tasksByDue.length,
  },
  component: metaComponent<TasksProps>(Tasks),
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      usage: `
import { Tasks, tasksDefinition } from '@tc96/blocks/data/tasks'
import { extendCollection } from '@tc96/patterns/collection/index'

const view = extendCollection(tasksDefinition, {
  remove: { layouts: ['kanban'] },
  change: { texts: { title: 'Minhas tarefas' } },
})

// Tasks2: the same block with sub-tasks. A task lists them in \`subtasks\`;
// checking one in "Ver subtarefas" reaches onAction as an edit of \`status\`.
// Its selection bar also offers "Criar subtarefa" for a single selected task.
const withSubtasks = extendCollection(tasksDefinition, {
  add: {
    subRecords: {
      field: 'subtasks',
      hideable: true,
      completed: 'completed',
      create: {
        fields: [{ id: 'status' }, { id: 'priority' }, { id: 'assignees' }],
      },
    },
  },
})

export function TasksScreen({ records, people, kinds, tags, state, onStateChange, onAction }) {
  return (
    <Tasks
      catalogs={{ kinds, people }}
      definition={view}
      onAction={onAction}
      onStateChange={onStateChange}
      records={records}
      state={state}
      tags={tags}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  render: (args) => <Tasks {...args} />,
  title: 'Blocks/Data/Tasks',
} satisfies Meta<TasksProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { records: tasksByDue },
  name: 'Tasks1',
  render: (args) => <TasksScreen {...args} />,
}

const tasks2Definition = extendCollection(tasksDefinition, {
  add: {
    subRecords: {
      field: 'subtasks',
      hideable: true,
      completed: 'completed',
      create: {
        fields: [{ id: 'status' }, { id: 'priority' }, { id: 'assignees' }],
      },
    },
  },
})

const [firstTree] = tasks2.filter((task) => task.subtasks?.length)

export const Tasks2: Story = {
  args: {
    catalogs: { kinds: tasks2Kinds, people: tasks2People },
    completable: true,
    defaultState: { groupBy: null, layout: 'datatable' },
    records: tasks2,
    savedViews: [],
    tags: tasks2Tags,
  },
  render: (args) => (
    <TasksScreen
      {...args}
      defaultState={{
        ...args.defaultState,
        expandedIds: firstTree ? [firstTree.id] : [],
      }}
      definition={tasks2Definition}
    />
  ),
}

const tasks2Args = Tasks2.args

const renderTasks2 = (args: Parameters<NonNullable<Story['render']>>[0]) => (
  <TasksScreen {...args} definition={tasks2Definition} />
)

const treeTitle = firstTree?.title ?? ''

const cardOf = (canvasElement: HTMLElement, title: string) => {
  const card = within(canvasElement)
    .getAllByRole('article')
    .find((candidate) => within(candidate).queryByText(title) !== null)
  if (card === undefined) throw new Error(`no card for ${title}`)
  return card
}

const subtasksCount = (canvasElement: HTMLElement) =>
  within(cardOf(canvasElement, treeTitle)).getByRole('button', {
    name: tasks2Definition.texts.subRecordsOf.replace('{label}', treeTitle),
  })

const [firstSubtask] = firstTree?.subtasks ?? []
const subtaskTitle = firstSubtask?.title ?? ''

const rowOf = (canvasElement: HTMLElement, title: string) => {
  const row = within(canvasElement).getByText(title).closest('tr')
  if (row === null) throw new Error(`no row for ${title}`)
  return row
}

const tableArgs2 = {
  ...tasks2Args,
  defaultState: { groupBy: null, layout: 'datatable' },
} satisfies Partial<TasksProps>

export const Tasks2TableExpandsSubtasks: Story = {
  args: tableArgs2,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      await canvas.findByRole('button', {
        name: `Expandir subtarefas de ${treeTitle}`,
      }),
    )
    await expect(await canvas.findByText(subtaskTitle)).toBeVisible()
    await expect(
      within(rowOf(canvasElement, subtaskTitle)).getByRole('checkbox'),
    ).toHaveAttribute('aria-disabled', 'true')
    await expect(
      within(rowOf(canvasElement, treeTitle)).getByRole('checkbox'),
    ).not.toHaveAttribute('aria-disabled')
    await userEvent.click(
      canvas.getByRole('button', {
        name: `Recolher subtarefas de ${treeTitle}`,
      }),
    )
    await waitFor(() => expect(canvas.queryByText(subtaskTitle)).toBeNull())
  },
  render: renderTasks2,
  tags: ['!dev', '!autodocs'],
}

export const Tasks2FilterChangesTheRows: Story = {
  args: tableArgs2,
  play: async ({ canvasElement }) => {
    await within(canvasElement).findAllByRole('combobox', {
      name: /^Status: /,
    })
    await expect(new Set(statusNames(canvasElement)).size).toBeGreaterThan(1)
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Status/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'A fazer' }),
    )
    await closeMenu()
    await waitFor(() =>
      expect(new Set(statusNames(canvasElement))).toEqual(
        new Set(['Status: A fazer']),
      ),
    )
  },
  render: renderTasks2,
  tags: ['!dev', '!autodocs'],
}

export const Tasks2EditsSubtaskPriority: Story = {
  args: tableArgs2,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      await canvas.findByRole('button', {
        name: `Expandir subtarefas de ${treeTitle}`,
      }),
    )
    await canvas.findByText(subtaskTitle)
    const priority = within(rowOf(canvasElement, subtaskTitle)).getByRole(
      'combobox',
      { name: /^Prioridade: / },
    )
    await expect(priority).toHaveAccessibleName('Prioridade: Urgente')
    await userEvent.click(priority)
    await userEvent.click(await screen.findByRole('option', { name: 'Baixa' }))
    await waitFor(() =>
      expect(
        within(rowOf(canvasElement, subtaskTitle)).getByRole('combobox', {
          name: /^Prioridade: /,
        }),
      ).toHaveAccessibleName('Prioridade: Baixa'),
    )
  },
  render: renderTasks2,
  tags: ['!dev', '!autodocs'],
}

export const Tasks2CompletesFromTheTitle: Story = {
  args: tableArgs2,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByText(treeTitle)
    const statusOf = () =>
      within(rowOf(canvasElement, treeTitle)).getByRole('combobox', {
        name: /^Status: /,
      })
    const toggle = within(rowOf(canvasElement, treeTitle)).getByRole('button', {
      name: `Concluir: ${treeTitle}`,
    })
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(toggle)
    await waitFor(() =>
      expect(statusOf()).toHaveAccessibleName('Status: Concluído'),
    )
    const pressed = within(rowOf(canvasElement, treeTitle)).getByRole(
      'button',
      { name: `Concluir: ${treeTitle}` },
    )
    await expect(pressed).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(pressed)
    await waitFor(() =>
      expect(statusOf()).toHaveAccessibleName('Status: A fazer'),
    )
  },
  render: renderTasks2,
  tags: ['!dev', '!autodocs'],
}

export const Tasks2KanbanCompletesFromTheTitle: Story = {
  args: { ...tasks2Args, defaultState: { groupBy: null, layout: 'kanban' } },
  play: async ({ canvasElement }) => {
    const columnOf = (name: string) =>
      within(canvasElement).getByRole('region', {
        name: new RegExp(`^${name}`),
      })
    await waitFor(() => cardOf(canvasElement, treeTitle))
    await expect(
      within(columnOf('Em andamento')).getByText(treeTitle),
    ).toBeVisible()
    await userEvent.click(
      within(cardOf(canvasElement, treeTitle)).getByRole('button', {
        name: `Concluir: ${treeTitle}`,
      }),
    )
    await waitFor(() =>
      expect(within(columnOf('Concluído')).getByText(treeTitle)).toBeVisible(),
    )
  },
  render: renderTasks2,
  tags: ['!dev', '!autodocs'],
}

export const Tasks2CompletesTheSelection: Story = {
  args: tableArgs2,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByText(treeTitle)
    await userEvent.click(
      within(rowOf(canvasElement, treeTitle)).getByRole('checkbox'),
    )
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Concluir' }),
    )
    await waitFor(() =>
      expect(
        within(rowOf(canvasElement, treeTitle)).getByRole('combobox', {
          name: /^Status: /,
        }),
      ).toHaveAccessibleName('Status: Concluído'),
    )
  },
  render: renderTasks2,
  tags: ['!dev', '!autodocs'],
}

export const Tasks2SetsPriorityFromMoreActions: Story = {
  args: tableArgs2,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByText(treeTitle)
    await userEvent.click(
      within(rowOf(canvasElement, treeTitle)).getByRole('checkbox'),
    )
    const bar = within(
      await canvas.findByRole('toolbar', {
        name: 'Ações das tarefas selecionadas',
      }),
    )
    await expect(bar.queryByRole('button', { name: 'Prioridade' })).toBeNull()
    await userEvent.click(bar.getByRole('button', { name: 'Mais ações' }))
    const more = within(await screen.findByRole('menu'))
    for (const name of ['Status', 'Prioridade', 'Projeto', 'Responsáveis'])
      await expect(more.getByRole('menuitem', { name })).toBeVisible()
    await userEvent.click(more.getByRole('menuitem', { name: 'Prioridade' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Baixa' }),
    )
    await waitFor(() =>
      expect(
        within(rowOf(canvasElement, treeTitle)).getByRole('combobox', {
          name: /^Prioridade: /,
        }),
      ).toHaveAccessibleName('Prioridade: Baixa'),
    )
  },
  render: renderTasks2,
  tags: ['!dev', '!autodocs'],
}

export const Tasks2CreatesSubtaskFromTheBar: Story = {
  args: tableArgs2,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByText(treeTitle)
    const [secondTitle] = tasks2
      .filter((task) => task.title !== treeTitle)
      .map((task) => task.title)
    await userEvent.click(
      within(rowOf(canvasElement, treeTitle)).getByRole('checkbox'),
    )
    await userEvent.click(
      within(rowOf(canvasElement, secondTitle ?? '')).getByRole('checkbox'),
    )
    const create = await canvas.findByRole('button', {
      name: 'Criar subtarefa',
    })
    await expect(create).toBeDisabled()
    await userEvent.click(
      within(rowOf(canvasElement, secondTitle ?? '')).getByRole('checkbox'),
    )
    await waitFor(() => expect(create).toBeEnabled())
    await userEvent.click(create)
    const dialog = within(
      await screen.findByRole('dialog', { name: 'Nova subtarefa' }),
    )
    await userEvent.type(
      dialog.getByRole('textbox', { name: 'Título da subtarefa' }),
      'Revisar o contrato de licença',
    )
    await userEvent.click(
      dialog.getByRole('button', { name: 'Criar subtarefa' }),
    )
    await userEvent.click(
      await canvas.findByRole('button', {
        name: `Expandir subtarefas de ${treeTitle}`,
      }),
    )
    await expect(
      await canvas.findByText('Revisar o contrato de licença'),
    ).toBeVisible()
  },
  render: renderTasks2,
  tags: ['!dev', '!autodocs'],
}

export const Tasks2ListExpandsSubtasks: Story = {
  args: { ...tasks2Args, defaultState: { groupBy: null, layout: 'list' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const [firstSubtask] = firstTree?.subtasks ?? []
    const toggle = await canvas.findByRole('button', {
      name: `Expandir subtarefas de ${treeTitle}`,
    })
    await expect(canvas.queryByText(firstSubtask?.title ?? '')).toBeNull()
    await userEvent.click(toggle)
    await expect(
      await canvas.findByText(firstSubtask?.title ?? ''),
    ).toBeVisible()
    await userEvent.click(
      canvas.getByRole('button', {
        name: `Recolher subtarefas de ${treeTitle}`,
      }),
    )
    await waitFor(() =>
      expect(canvas.queryByText(firstSubtask?.title ?? '')).toBeNull(),
    )
  },
  render: renderTasks2,
  tags: ['!dev', '!autodocs'],
}

export const Tasks2KanbanCreatesAndChecksSubtask: Story = {
  args: { ...tasks2Args, defaultState: { groupBy: null, layout: 'kanban' } },
  play: async ({ canvasElement }) => {
    const total = firstTree?.subtasks?.length ?? 0
    const done =
      firstTree?.subtasks?.filter((task) => task.status === 'done').length ?? 0
    await waitFor(() =>
      expect(subtasksCount(canvasElement)).toHaveTextContent(
        `${done}/${total}`,
      ),
    )

    await userEvent.click(subtasksCount(canvasElement))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Criar subtarefa' }),
    )
    const create = within(
      await screen.findByRole('dialog', { name: 'Nova subtarefa' }),
    )
    await userEvent.type(
      create.getByRole('textbox', { name: 'Título da subtarefa' }),
      'Revisar o contrato de licença',
    )
    await userEvent.click(
      create.getByRole('button', { name: 'Criar subtarefa' }),
    )
    await waitFor(() =>
      expect(subtasksCount(canvasElement)).toHaveTextContent(
        `${done}/${total + 1}`,
      ),
    )

    await userEvent.click(subtasksCount(canvasElement))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Ver subtarefas' }),
    )
    const view = within(await screen.findByRole('dialog', { name: treeTitle }))
    await userEvent.click(
      await view.findByRole('checkbox', {
        name: 'Revisar o contrato de licença',
      }),
    )
    await userEvent.click(view.getByRole('button', { name: 'Fechar' }))
    await waitFor(() =>
      expect(subtasksCount(canvasElement)).toHaveTextContent(
        `${done + 1}/${total + 1}`,
      ),
    )
  },
  render: renderTasks2,
  tags: ['!dev', '!autodocs'],
}

const statusNames = (canvasElement: HTMLElement) =>
  within(canvasElement)
    .queryAllByRole('combobox', { name: /^Status: / })
    .map((field) => field.getAttribute('aria-label'))

export const Tasks1FilterChangesTheRows: Story = {
  args: { defaultState: { groupBy: null, layout: 'datatable' } },
  play: async ({ canvasElement }) => {
    await within(canvasElement).findAllByRole('combobox', {
      name: /^Status: /,
    })
    await expect(new Set(statusNames(canvasElement)).size).toBeGreaterThan(1)
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Status/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'A fazer' }),
    )
    await closeMenu()
    await waitFor(() =>
      expect(new Set(statusNames(canvasElement))).toEqual(
        new Set(['Status: A fazer']),
      ),
    )
  },
  render: (args) => <TasksScreen {...args} records={tasksByDue} />,
  tags: ['!dev', '!autodocs'],
}

export const Tasks1EditChangesTheCell: Story = {
  args: { defaultState: { groupBy: null, layout: 'datatable' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const done = await canvas.findAllByRole('combobox', {
      name: 'Status: Concluído',
    })
    await userEvent.click(done[0])
    await userEvent.click(
      await screen.findByRole('option', { name: 'A fazer' }),
    )
    await waitFor(() =>
      expect(
        canvas.queryAllByRole('combobox', { name: 'Status: Concluído' }),
      ).toHaveLength(done.length - 1),
    )
  },
  render: (args) => <TasksScreen {...args} records={tasksByDue} />,
  tags: ['!dev', '!autodocs'],
}

export const EmptyGroupsStartClosed: Story = {
  args: {
    defaultState: { groupBy: 'priority', layout: 'list' },
    records: firstPage.filter((task) => task.priority !== 'low'),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      await canvas.findByRole('button', { name: 'Recolher Urgente' }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Expandir Baixa' }),
    ).toHaveAttribute('aria-expanded', 'false')
  },
  tags: ['!dev', '!autodocs'],
}

const kanbanArgs = {
  defaultState: { groupBy: 'priority', layout: 'kanban' },
  records: tasksByDue,
} satisfies Partial<TasksProps>

export const Kanban: Story = {
  args: kanbanArgs,
  tags: ['!dev', '!autodocs'],
}

export const ListRowOmitsTheGroupedField: Story = {
  args: { defaultState: { groupBy: 'status', layout: 'list' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      await canvas.findByRole('button', {
        name: `Abrir tarefa: ${firstTask.title}`,
      }),
    ).toBeVisible()
    await expect(
      canvas.queryAllByRole('combobox', { name: /^Status/ }),
    ).toHaveLength(0)
    await expect(
      canvas.getAllByLabelText(/^Prioridade/).length,
    ).toBeGreaterThan(0)
  },
  tags: ['!dev', '!autodocs'],
}

const headerLabels = (canvasElement: HTMLElement) =>
  [
    ...canvasElement.querySelectorAll('[data-slot="list-view-header-cell"]'),
  ].map((cell) => cell.textContent)

const leftOf = (element: Element | null) =>
  Math.round(element?.getBoundingClientRect().left ?? Number.NaN)

export const ListHeaderLinesUpWithTheRows: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const title = await canvas.findByRole('button', {
      name: `Abrir tarefa: ${firstTask.title}`,
    })
    await expect(headerLabels(canvasElement)).toEqual([
      'Tarefa',
      'Status',
      'Prioridade',
      'Prazo',
      'Responsáveis',
    ])
    const header = canvasElement.querySelector(
      '[data-slot="list-view-header-row"]',
    )
    await expect(
      leftOf(
        canvas.getByRole('checkbox', { name: 'Selecionar todas as tarefas' }),
      ),
    ).toBe(
      leftOf(
        canvas.getByRole('checkbox', {
          name: `Selecionar ${firstTask.title}`,
        }),
      ),
    )
    await expect(
      leftOf(
        header?.querySelector('[data-slot="list-view-header-cell"]') ?? null,
      ),
    ).toBe(leftOf(title))
    const row = title.closest('[data-slot="tasks-row"]')
    for (const id of ['status', 'priority', 'due', 'assignees']) {
      const field = row?.querySelector(`[data-column-id="${id}"]`) ?? null
      const cell = [
        ...(header?.querySelectorAll('[data-slot="list-view-header-cell"]') ??
          []),
      ][['title', 'status', 'priority', 'due', 'assignees'].indexOf(id)]
      await expect(leftOf(cell ?? null)).toBe(leftOf(field))
    }
  },
  tags: ['!dev', '!autodocs'],
}

export const ListHeaderKeepsTheFieldsOfTheStatusGrouping: Story = {
  args: { defaultState: { groupBy: 'status', layout: 'list' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const title = await canvas.findByRole('button', {
      name: `Abrir tarefa: ${firstTask.title}`,
    })
    await expect(headerLabels(canvasElement)).toEqual([
      'Tarefa',
      'Prioridade',
      'Prazo',
      'Responsáveis',
    ])
    await expect(
      leftOf(
        canvasElement.querySelector('[data-slot="list-view-header-cell"]'),
      ),
    ).toBe(leftOf(title))
  },
  tags: ['!dev', '!autodocs'],
}

export const Table: Story = {
  args: tableArgs,
  tags: ['!dev', '!autodocs'],
}

export const CreateFromMenu: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('navigation', { name: 'Paginação de tarefas' }),
    ).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Nova tarefa' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Checklist' }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      option: 'checklist',
      type: 'create',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuFiltersByStatus: Story = {
  play: async ({ args, canvasElement }) => {
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Status/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'A fazer' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ filters: { status: 'todo' }, page: 1 }),
      { filter: 'status', type: 'filter', value: 'todo' },
    )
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
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ filters: {}, page: 1 }),
      { type: 'clearFilters' },
    )
    await closeMenu()
    await expect(
      within(canvasElement).getByRole('button', { name: 'Visualização' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuNamesAnyValuePerFilter: Story = {
  play: async ({ canvasElement }) => {
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Prioridade/ }))
    await expect(
      await screen.findByRole('menuitemradio', { name: 'Todas' }),
    ).toBeVisible()
    await closeMenu()

    const reopened = await openDisplayMenu(canvasElement)
    await userEvent.click(reopened.getByRole('menuitem', { name: /^Status/ }))
    await expect(
      await screen.findByRole('menuitemradio', { name: 'Todos' }),
    ).toBeVisible()
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuToggleColumn: Story = {
  play: async ({ args, canvasElement }) => {
    await openDisplayMenu(canvasElement)
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Responsáveis' }),
    )
    const visibleColumns = expect.not.arrayContaining(['assignees'])
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ visibleColumns }),
      { type: 'visibleColumns', visibleColumns },
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({
        visibleColumns: expect.arrayContaining(['priority']),
      }),
      expect.anything(),
    )
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuGroupsTheKanban: Story = {
  args: kanbanArgs,
  play: async ({ args, canvasElement }) => {
    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /^Agrupamento/ }))
    await expect(
      await screen.findByRole('menuitemradio', { name: 'Prioridade' }),
    ).toBeVisible()
    // Owner decision of 2026-12-10 (#762): the kanban offers every declared grouping, movable or not.
    await expect(
      screen.getByRole('menuitemradio', { name: 'Projeto' }),
    ).toBeVisible()
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Status' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ groupBy: 'status', layout: 'kanban' }),
      { groupBy: 'status', type: 'groupBy' },
    )
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const KanbanHasNoPagination: Story = {
  args: kanbanArgs,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      await canvas.findByRole('region', { name: 'Urgente' }),
    ).toBeVisible()
    await expect(
      canvas.queryByRole('navigation', { name: 'Paginação de tarefas' }),
    ).toBeNull()

    const menu = await openDisplayMenu(canvasElement)
    await userEvent.click(menu.getByRole('menuitemradio', { name: 'Lista' }))
    await closeMenu()
    await expect(
      await canvas.findByRole('navigation', { name: 'Paginação de tarefas' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

const [firstTask] = tasksByDue

export const SavedViewSwitcherReportsTheChoice: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Todas as tarefas' }),
    )
    const views = within(await screen.findByRole('dialog'))
    await userEvent.click(views.getByRole('button', { name: /^Atrasadas/ }))
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 1, savedViewId: 'overdue' }),
      { savedViewId: 'overdue', type: 'savedView' },
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

    await userEvent.click(canvas.getByRole('button', { name: /^Atrasadas/ }))
    const reopened = within(await screen.findByRole('dialog'))
    await userEvent.click(
      reopened.getByRole('button', { name: 'Todas as tarefas' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ savedViewId: null, view: null }),
      { type: 'view', view: null },
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
  tags: ['!dev', '!autodocs'],
}

export const CellEditReportsTheField: Story = {
  args: tableArgs,
  play: async ({ args, canvasElement }) => {
    const trigger = within(canvasElement).getAllByRole('combobox', {
      name: 'Status: Concluído',
    })[0]
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole('option', { name: 'A fazer' }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      field: 'status',
      id: firstTask.id,
      type: 'edit',
      value: 'todo',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const SelectionRunsStatusChoice: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('checkbox', { name: `Selecionar ${firstTask.title}` }),
    )
    const actions = within(
      await canvas.findByRole('toolbar', {
        name: 'Ações das tarefas selecionadas',
      }),
    )
    await userEvent.click(actions.getByRole('button', { name: 'Mais ações' }))
    await userEvent.click(
      within(await screen.findByRole('menu')).getByRole('menuitem', {
        name: 'Status',
      }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Concluído' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ selectedIds: [] }),
      { cause: 'action', selectedIds: [], type: 'select' },
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      action: 'status',
      choice: 'done',
      ids: [firstTask.id],
      type: 'run',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const SelectionGroupsFieldActions: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('checkbox', { name: `Selecionar ${firstTask.title}` }),
    )
    const toolbar = await canvas.findByRole('toolbar', {
      name: 'Ações das tarefas selecionadas',
    })
    const bar = within(toolbar)
    for (const name of ['Status', 'Prioridade', 'Projeto', 'Responsáveis'])
      await expect(bar.queryByRole('button', { name })).toBeNull()
    await expect(
      bar.queryByRole('button', { name: 'Criar subtarefa' }),
    ).toBeNull()
    const divider = toolbar.querySelector('hr[aria-orientation="vertical"]')
    await expect(divider?.nextElementSibling).toHaveAccessibleName('Excluir')
    await userEvent.click(bar.getByRole('button', { name: 'Mais ações' }))
    const more = within(await screen.findByRole('menu'))
    for (const name of ['Status', 'Prioridade', 'Projeto', 'Responsáveis'])
      await expect(more.getByRole('menuitem', { name })).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const SelectionRunsNoProjectChoice: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('checkbox', { name: `Selecionar ${firstTask.title}` }),
    )
    const actions = within(
      await canvas.findByRole('toolbar', {
        name: 'Ações das tarefas selecionadas',
      }),
    )
    await userEvent.click(actions.getByRole('button', { name: 'Mais ações' }))
    await userEvent.click(
      within(await screen.findByRole('menu')).getByRole('menuitem', {
        name: 'Projeto',
      }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Sem projeto' }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenLastCalledWith({
      action: 'kind',
      choice: 'none',
      ids: [firstTask.id],
      type: 'run',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: {
    defaultState: {
      groupBy: 'priority',
      layout: 'list',
      selectedIds: [firstTask.id],
    },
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

export const PendingShowsSkeleton: Story = {
  args: { pending: true, records: [], total: 0 },
  play: async ({ canvasElement }) => {
    await expectSkeletonWhilePending(canvasElement)
  },
  tags: ['!dev', '!autodocs'],
}

const pendingArgs = { pending: true, records: [], total: 0 }

export const MountsOnceInTheList: Story = {
  ...mountsOnce(pendingArgs, {
    footer: true,
    mode: 'list',
    recordText: firstTask.title,
  }),
  tags: ['!dev', '!autodocs'],
}

export const MountsOnceInTheTable: Story = {
  args: tableArgs,
  ...mountsOnce(pendingArgs, {
    footer: true,
    mode: 'table',
    recordText: firstTask.title,
  }),
  tags: ['!dev', '!autodocs'],
}

export const MountsOnceInTheKanban: Story = {
  args: kanbanArgs,
  ...mountsOnce(pendingArgs, {
    footer: false,
    mode: 'kanban',
    recordText: firstTask.title,
  }),
  tags: ['!dev', '!autodocs'],
}

const withUnknownColumn = extendCollection(tasksDefinition, {
  add: { columns: [{ id: 'extra' }], labels: { columns: { extra: 'Extra' } } },
})

const cellsUnder = (canvasElement: HTMLElement, header: string) => {
  const canvas = within(canvasElement)
  const index = canvas
    .getAllByRole('columnheader')
    .findIndex((cell) => cell.textContent?.trim() === header)
  return canvas
    .getAllByRole('row')
    .slice(1)
    .map((row) => row.children[index])
}

export const UnknownColumnDrawsNothing: Story = {
  args: {
    defaultState: {
      layout: 'datatable',
      visibleColumns: withUnknownColumn.columns.map(({ id }) => id),
    },
    definition: withUnknownColumn,
  } as never,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(await canvas.findByText(firstPage[0].title)).toBeVisible()
    const headers = canvas
      .getAllByRole('columnheader')
      .map((header) => header.textContent?.trim())
    await expect(headers).toContain('Extra')
    const extra = cellsUnder(canvasElement, 'Extra')
    await expect(extra).toHaveLength(firstPage.length)
    for (const cell of extra) await expect(cell).toHaveTextContent(/^$/)
    const titles = cellsUnder(canvasElement, 'Tarefa')
    await expect(titles[0]).toHaveTextContent(firstPage[0].title)
  },
  tags: ['!dev', '!autodocs'],
}

const appListFields = [
  { id: 'priority', width: 'w-28' },
  { id: 'due', width: 'w-32' },
  { id: 'kind', width: 'w-32' },
  { id: 'tags', width: 'w-24' },
  { id: 'assignees', width: 'w-40' },
] as const

const appListOrder = extendCollection(tasksDefinition, {
  change: {
    defaults: {
      visibleColumns: ['title', 'priority', 'due', 'kind', 'assignees'],
    },
    list: { fields: appListFields },
  },
})

const headerColumnIds = (canvasElement: HTMLElement) =>
  [
    ...canvasElement.querySelectorAll(
      '[data-slot="list-view-header-row"] [data-column-id]',
    ),
  ].map((cell) => cell.getAttribute('data-column-id'))

const rowsOf = (canvasElement: HTMLElement) => [
  ...canvasElement.querySelectorAll('[data-slot="tasks-row"]'),
]

const expectRowsUnderTheHeader = async (
  canvasElement: HTMLElement,
  fieldIds: readonly string[],
) => {
  const header = canvasElement.querySelector(
    '[data-slot="list-view-header-row"]',
  )
  for (const row of rowsOf(canvasElement)) {
    await expect(
      [...row.querySelectorAll('[data-column-id]')].map((field) =>
        field.getAttribute('data-column-id'),
      ),
    ).toEqual(fieldIds)
    for (const id of fieldIds) {
      await expect(leftOf(row.querySelector(`[data-column-id="${id}"]`))).toBe(
        leftOf(header?.querySelector(`[data-column-id="${id}"]`) ?? null),
      )
    }
  }
}

export const ListFieldsFollowTheDefinition: Story = {
  args: {
    defaultState: { groupBy: null, layout: 'list' },
    definition: appListOrder,
  } as never,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(await canvas.findByText(firstPage[0].title)).toBeVisible()
    await expect(headerLabels(canvasElement)).toEqual([
      'Tarefa',
      'Prioridade',
      'Prazo',
      'Projeto',
      'Responsáveis',
    ])
    await expect(headerColumnIds(canvasElement)).toEqual([
      'title',
      'priority',
      'due',
      'kind',
      'assignees',
    ])
    await expect(rowsOf(canvasElement)).toHaveLength(firstPage.length)
    await expectRowsUnderTheHeader(canvasElement, [
      'priority',
      'due',
      'kind',
      'assignees',
    ])
  },
  tags: ['!dev', '!autodocs'],
}

const withRowMenu = extendCollection(appListOrder, {
  change: {
    actions: { delete: { on: ['row', 'selection'], when: { overdue: false } } },
  },
})

export const ListRowMenuKeepsTheFieldsAligned: Story = {
  args: {
    defaultState: { groupBy: null, layout: 'list' },
    definition: withRowMenu,
  } as never,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(await canvas.findByText(firstPage[0].title)).toBeVisible()
    await expect(headerColumnIds(canvasElement)).toEqual([
      'title',
      'priority',
      'due',
      'kind',
      'assignees',
      'actions',
    ])
    const menus = canvas.getAllByRole('button', { name: /^Ações de / })
    const overdue = firstPage.filter((task) => task.overdue === true).length
    await expect(overdue).toBeGreaterThan(0)
    await expect(menus).toHaveLength(firstPage.length - overdue)
    await expectRowsUnderTheHeader(canvasElement, [
      'priority',
      'due',
      'kind',
      'assignees',
      'actions',
    ])
  },
  tags: ['!dev', '!autodocs'],
}

const withAddedColumn = extendCollection(tasksDefinition, {
  add: {
    columns: [{ after: 'title', hideable: true, id: 'situation', size: 120 }],
    labels: { columns: { situation: 'Situação' } },
  },
  change: {
    defaults: {
      visibleColumns: ['title', 'situation', 'priority', 'due', 'kind'],
    },
    list: {
      fields: [{ id: 'situation' }, ...appListFields],
    },
  },
})

const partsWithStatus = {
  ...tasksParts,
  cells: {
    ...tasksParts.cells,
    situation: ({ record }: { record: TasksTask }) => (
      <span data-testid="status-cell">{record.status}</span>
    ),
  },
}

export const ListFieldsTakeAnAddedColumn: Story = {
  args: {
    defaultState: { groupBy: null, layout: 'list' },
    definition: withAddedColumn,
    parts: partsWithStatus,
  } as never,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(await canvas.findByText(firstPage[0].title)).toBeVisible()
    await expect(headerLabels(canvasElement)).toEqual([
      'Tarefa',
      'Situação',
      'Prioridade',
      'Prazo',
      'Projeto',
    ])
    await expect(canvas.getAllByTestId('status-cell')[0]).toHaveTextContent(
      firstPage[0].status,
    )
    await expectRowsUnderTheHeader(canvasElement, [
      'situation',
      'priority',
      'due',
      'kind',
    ])
  },
  tags: ['!dev', '!autodocs'],
}

const cardFieldIds = (card: HTMLElement) =>
  [...card.querySelectorAll('[data-slot="kanban-card-field"]')].map((field) =>
    field.getAttribute('data-column-id'),
  )

const cardsOf = async (canvasElement: HTMLElement) => {
  await waitFor(() =>
    expect(
      canvasElement.querySelectorAll('[data-pattern="kanban-card"]').length,
    ).toBeGreaterThan(0),
  )
  return [
    ...canvasElement.querySelectorAll<HTMLElement>(
      '[data-pattern="kanban-card"]',
    ),
  ]
}

const appCardOrder = extendCollection(tasksDefinition, {
  change: {
    defaults: {
      visibleColumns: ['title', 'priority', 'due', 'kind', 'assignees'],
    },
    kanban: {
      fields: [
        { id: 'priority', interactive: true },
        { id: 'due', interactive: true },
        { id: 'tags', interactive: true },
        { id: 'assignees', interactive: true },
      ],
    },
  },
})

export const KanbanFieldsFollowTheDefinition: Story = {
  args: {
    defaultState: { groupBy: 'status', layout: 'kanban' },
    definition: appCardOrder,
    records: tasksByDue,
  } as never,
  play: async ({ canvasElement }) => {
    const cards = await cardsOf(canvasElement)
    for (const card of cards) {
      await expect(cardFieldIds(card)).toEqual(['priority', 'due', 'assignees'])
    }
    const labels = [
      ...cards[0].querySelectorAll('[data-slot="kanban-card-field"]'),
    ].map((field) => field.firstElementChild?.textContent)
    await expect(labels).toEqual(['Prioridade', 'Prazo', 'Responsáveis'])
  },
  tags: ['!dev', '!autodocs'],
}

export const KanbanCardOmitsTheGroupedField: Story = {
  args: kanbanArgs,
  play: async ({ canvasElement }) => {
    const cards = await cardsOf(canvasElement)
    for (const card of cards) {
      await expect(cardFieldIds(card)).not.toContain('priority')
      await expect(cardFieldIds(card)).toContain('due')
    }
  },
  tags: ['!dev', '!autodocs'],
}

const withAddedCardColumn = extendCollection(tasksDefinition, {
  add: {
    columns: [{ after: 'title', hideable: true, id: 'situation', size: 120 }],
    labels: { columns: { situation: 'Situação' } },
  },
  change: {
    defaults: { visibleColumns: ['title', 'situation', 'due'] },
    kanban: { fields: [{ id: 'situation' }, { id: 'due', interactive: true }] },
  },
})

export const KanbanFieldsTakeAnAddedColumn: Story = {
  args: {
    defaultState: { groupBy: 'priority', layout: 'kanban' },
    definition: withAddedCardColumn,
    parts: partsWithStatus,
    records: tasksByDue,
  } as never,
  play: async ({ canvasElement }) => {
    const cards = await cardsOf(canvasElement)
    for (const card of cards) {
      await expect(cardFieldIds(card)).toEqual(['situation', 'due'])
    }
    await expect(
      within(cards[0]).getByTestId('status-cell').textContent,
    ).toMatch(/^(todo|in-progress|done|canceled)$/)
  },
  tags: ['!dev', '!autodocs'],
}

const createFromTheDialog = async (canvasElement: HTMLElement) => {
  const canvas = within(canvasElement)
  await userEvent.click(
    await canvas.findByRole('button', { name: 'Nova tarefa' }),
  )
  await userEvent.click(await screen.findByRole('menuitem', { name: 'Tarefa' }))
  const dialog = await screen.findByRole('dialog', { name: /Nova tarefa/ })
  await userEvent.type(
    within(dialog).getByRole('textbox', { name: 'Título da tarefa' }),
    'Revisar o contrato de licença',
  )
  await userEvent.click(
    within(dialog).getByRole('button', { name: /Criar tarefa/ }),
  )
  await waitFor(() =>
    expect(screen.queryByRole('dialog', { name: /Nova tarefa/ })).toBeNull(),
  )
}

export const Tasks1CreatesFromTheDialog: Story = {
  args: { records: tasksByDue },
  play: async ({ args, canvasElement }) => {
    await createFromTheDialog(canvasElement)
    await expect(args.onAction).toHaveBeenCalledWith({
      option: 'task',
      type: 'create',
    })
  },
  render: (args) => <TasksScreen {...args} />,
  tags: ['!dev', '!autodocs'],
}

export const Tasks2CreatesFromTheDialog: Story = {
  args: tasks2Args,
  play: async ({ args, canvasElement }) => {
    await createFromTheDialog(canvasElement)
    await expect(
      await within(canvasElement).findByText('Revisar o contrato de licença'),
    ).toBeVisible()
    await expect(args.onAction).toHaveBeenCalledWith({
      option: 'task',
      type: 'create',
    })
  },
  render: renderTasks2,
  tags: ['!dev', '!autodocs'],
}
