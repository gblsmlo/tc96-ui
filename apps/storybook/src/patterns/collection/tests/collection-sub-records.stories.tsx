import type { Meta, StoryObj } from '@storybook/react-vite'
import { ptBRVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  collectionType,
  defineCollection,
  defineCollectionParts,
} from '@tc96/patterns'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'

interface Task {
  readonly assignee: string
  readonly id: string
  readonly subtasks?: readonly Task[]
  readonly title: string
}

const tasksDefinition = defineCollection({
  columns: [
    { grow: true, id: 'title', size: 320 },
    { id: 'assignee', size: 180 },
  ],
  defaults: { layout: 'datatable' },
  key: 'tasks',
  labels: { columns: { assignee: 'Responsável', title: 'Tarefa' } },
  layouts: { datagrid: true, datatable: true },
  record: {
    key: 'id',
    label: 'title',
    subRecords: { field: 'subtasks', hideable: true },
    type: collectionType<Task>(),
  },
  selection: true,
  texts: {
    expandRecord: 'Expandir subtarefas de {label}',
    collapseRecord: 'Recolher subtarefas de {label}',
    showSubRecords: 'Mostrar subtarefas',
    title: 'Fila de tarefas',
  },
})

type TaskCellProps = CollectionCellProps<typeof tasksDefinition>

function TitleCell({ record }: TaskCellProps) {
  return <span className="truncate font-medium">{record.title}</span>
}

function AssigneeCell({ record }: TaskCellProps) {
  return <span className="truncate">{record.assignee}</span>
}

const tasksParts = defineCollectionParts(tasksDefinition, {
  cells: { assignee: AssigneeCell, title: TitleCell },
})

const tasks: readonly Task[] = [
  {
    assignee: 'Ana Lima',
    id: 't1',
    subtasks: [
      { assignee: 'Rui Matos', id: 't1-1', title: 'Revisar textos' },
      { assignee: 'Ana Lima', id: 't1-2', title: 'Publicar páginas' },
    ],
    title: 'Lançar o site',
  },
  { assignee: 'Paulo Reis', id: 't2', title: 'Fechar o orçamento' },
  {
    assignee: 'Marina Costa',
    id: 't3',
    subtasks: [
      { assignee: 'Marina Costa', id: 't3-1', title: 'Listar fornecedores' },
    ],
    title: 'Trocar o fornecedor',
  },
]

type TasksProps = CollectionProps<typeof tasksDefinition>

function Tasks(props: Omit<TasksProps, 'definition' | 'parts' | 'records'>) {
  return (
    <Collection
      {...props}
      definition={tasksDefinition}
      parts={tasksParts}
      records={tasks}
    />
  )
}

const meta = {
  component: Tasks,
  parameters: { layout: 'padded' },
  tags: ['!dev', '!autodocs'],
  title: 'Patterns/Collection/Tests/SubRecords',
} satisfies Meta<typeof Tasks>

export default meta

type Story = StoryObj<typeof meta>

const labels = ptBRVocabularyLabels
const onAction = fn()
const onStateChange = fn()

const clearReports = () => {
  onAction.mockClear()
  onStateChange.mockClear()
}

const startsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const tableOf = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('table', { name: tasksDefinition.texts.title }),
  )

const expandLabel = (title: string) =>
  tasksDefinition.texts.expandRecord.replace('{label}', title)

const collapseLabel = (title: string) =>
  tasksDefinition.texts.collapseRecord.replace('{label}', title)

const rowOf = (table: HTMLElement, title: string) => {
  const row = within(table)
    .getAllByRole('row')
    .find((candidate) => within(candidate).queryByText(title) !== null)
  if (row === undefined) throw new Error(`no row for ${title}`)
  return row
}

export const Default: Story = {
  name: 'Sub-records',
}

export const DataGrid: Story = {
  args: { defaultState: { layout: 'datagrid' } },
}

export const ExpandReportsOneChange: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const table = await tableOf(canvasElement)
    await expect(within(table).queryByText('Revisar textos')).toBeNull()
    await expect(
      within(rowOf(table, 'Fechar o orçamento')).queryByRole('button', {
        name: expandLabel('Fechar o orçamento'),
      }),
    ).toBeNull()

    const toggle = within(table).getByRole('button', {
      name: expandLabel('Lançar o site'),
    })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(toggle)

    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: ['t1'] }),
      { expanded: true, id: 't1', type: 'expand' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(within(table).getByText('Revisar textos')).toBeVisible(),
    )
    await expect(
      within(table).getByRole('button', {
        name: collapseLabel('Lançar o site'),
      }),
    ).toHaveAttribute('aria-expanded', 'true')
    await expect(
      within(rowOf(table, 'Revisar textos')).getByRole('checkbox'),
    ).toHaveAttribute('aria-disabled', 'true')
    await expect(
      within(rowOf(table, 'Lançar o site')).getByRole('checkbox'),
    ).not.toHaveAttribute('aria-disabled')
  },
}

export const ShowSubRecordsReportsOneChange: Story = {
  args: {
    defaultState: { expandedIds: ['t1'] },
    onAction,
    onStateChange,
  },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const table = await tableOf(canvasElement)
    await waitFor(() =>
      expect(within(table).getByText('Revisar textos')).toBeVisible(),
    )
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: startsWith(labels.viewSettings.display),
      }),
    )
    const menu = within(await screen.findByRole('menu'))
    const toggle = menu.getByRole('menuitemcheckbox', {
      name: tasksDefinition.texts.showSubRecords,
    })
    await expect(toggle).toBeChecked()
    await userEvent.click(toggle)

    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: ['t1'], showSubRecords: false }),
      { showSubRecords: false, type: 'showSubRecords' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await userEvent.keyboard('{Escape}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await waitFor(() =>
      expect(within(table).queryByText('Revisar textos')).toBeNull(),
    )
    await expect(
      within(table).queryByRole('button', {
        name: collapseLabel('Lançar o site'),
      }),
    ).toBeNull()
  },
}

export const ExpandInTheDataGrid: Story = {
  args: { defaultState: { layout: 'datagrid' }, onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const grid = await waitFor(() =>
      within(canvasElement).getByRole('treegrid', {
        name: tasksDefinition.texts.title,
      }),
    )
    await userEvent.click(
      within(grid).getByRole('button', {
        name: expandLabel('Trocar o fornecedor'),
      }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: ['t3'] }),
      { expanded: true, id: 't3', type: 'expand' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(within(grid).getByText('Listar fornecedores')).toBeVisible(),
    )
  },
}
