import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  type CollectionRecordProps,
  collectionType,
  defineCollection,
  defineCollectionParts,
  KanbanCard,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
  ListRow,
  ListRowBody,
  ListRowExpandToggle,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowTitle,
  ListRowTrailing,
} from '@tc96/patterns'
import { ptBRVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'

interface Task {
  readonly assignee: string
  readonly done: boolean
  readonly id: string
  readonly subtasks?: readonly Task[]
  readonly title: string
}

const assignees = ['Ana Lima', 'Marina Costa', 'Paulo Reis', 'Rui Matos']

const tasksDefinition = defineCollection({
  columns: [
    { grow: true, id: 'title', size: 320 },
    { id: 'assignee', size: 180 },
  ],
  defaults: { layout: 'datatable' },
  edits: ['assignee'],
  groupings: {
    assignee: { field: 'assignee', options: assignees },
  },
  key: 'tasks',
  labels: {
    columns: { assignee: 'Responsável', title: 'Tarefa' },
    groupings: { assignee: 'Responsável' },
  },
  layouts: {
    datagrid: true,
    datatable: true,
    kanban: { groupBy: 'assignee' },
    list: true,
  },
  record: {
    key: 'id',
    label: 'title',
    subRecords: {
      completed: 'done',
      create: { fields: [{ id: 'assignee' }] },
      field: 'subtasks',
      hideable: true,
    },
    type: collectionType<Task>(),
  },
  selection: true,
  texts: {
    expandRecord: 'Expandir subtarefas de {label}',
    collapseRecord: 'Recolher subtarefas de {label}',
    addSubRecord: 'Adicionar subtarefa',
    createSubRecord: 'Criar subtarefa',
    newSubRecord: 'Nova subtarefa',
    showSubRecords: 'Mostrar subtarefas',
    subRecordTitle: 'Título da subtarefa',
    subRecordsOf: 'Subtarefas de {label}',
    title: 'Fila de tarefas',
    viewSubRecords: 'Ver subtarefas',
  },
})

type TaskCellProps = CollectionCellProps<typeof tasksDefinition>

function TitleCell({ record }: TaskCellProps) {
  return <span className="truncate font-medium">{record.title}</span>
}

function AssigneeCell({ labels, record, report }: TaskCellProps) {
  return (
    <Select
      onValueChange={(value) => {
        if (value !== null) {
          report({ field: 'assignee', id: record.id, type: 'edit', value })
        }
      }}
      value={record.assignee}
    >
      <SelectTrigger aria-label={labels.columns.assignee} size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {assignees.map((assignee) => (
          <SelectItem key={assignee} value={assignee}>
            {assignee}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  )
}

type TaskRecordProps = CollectionRecordProps<typeof tasksDefinition>

function TaskRow({
  fields,
  onSelectedChange,
  record,
  report,
  selectable,
  selected,
}: TaskRecordProps) {
  return (
    <ListRow selected={selected}>
      <ListRowSelect
        aria-label={`Selecionar ${record.title}`}
        checked={selected}
        disabled={!selectable}
        onCheckedChange={(checked) => onSelectedChange?.(checked === true)}
      />
      <ListRowExpandToggle />
      <ListRowBody>
        <ListRowTitle>
          <ListRowOpenTrigger
            onClick={() => report({ id: record.id, type: 'open' })}
          >
            {record.title}
          </ListRowOpenTrigger>
        </ListRowTitle>
      </ListRowBody>
      <ListRowTrailing>{fields}</ListRowTrailing>
    </ListRow>
  )
}

function TaskCard({ record, report, subRecords }: TaskRecordProps) {
  return (
    <KanbanCard interactive>
      <KanbanCardOpenTrigger
        aria-label={record.title}
        onClick={() => report({ id: record.id, type: 'open' })}
      />
      <KanbanCardHeader>
        <KanbanCardTitle>{record.title}</KanbanCardTitle>
      </KanbanCardHeader>
      {subRecords ? <KanbanCardFooter>{subRecords}</KanbanCardFooter> : null}
    </KanbanCard>
  )
}

const tasksParts = defineCollectionParts(tasksDefinition, {
  cells: { assignee: AssigneeCell, title: TitleCell },
  records: { kanban: TaskCard, list: TaskRow },
})

const tasks: readonly Task[] = [
  {
    assignee: 'Ana Lima',
    done: false,
    id: 't1',
    subtasks: [
      {
        assignee: 'Rui Matos',
        done: true,
        id: 't1-1',
        title: 'Revisar textos',
      },
      {
        assignee: 'Ana Lima',
        done: false,
        id: 't1-2',
        title: 'Publicar páginas',
      },
    ],
    title: 'Lançar o site',
  },
  {
    assignee: 'Paulo Reis',
    done: false,
    id: 't2',
    title: 'Fechar o orçamento',
  },
  {
    assignee: 'Marina Costa',
    done: false,
    id: 't3',
    subtasks: [
      {
        assignee: 'Marina Costa',
        done: false,
        id: 't3-1',
        title: 'Listar fornecedores',
      },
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

const listOf = (container: HTMLElement) =>
  waitFor(() => {
    const list = container.querySelector<HTMLElement>('[data-slot="list-view"]')
    if (list === null) throw new Error('no list')
    return list
  })

const articleOf = (container: HTMLElement, title: string) => {
  const article = within(container)
    .getAllByRole('article')
    .find((candidate) => within(candidate).queryByText(title) !== null)
  if (article === undefined) throw new Error(`no article for ${title}`)
  return article
}

export const List: Story = {
  args: { defaultState: { layout: 'list' } },
}

export const ExpandInTheList: Story = {
  args: { defaultState: { layout: 'list' }, onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const list = await listOf(canvasElement)
    await waitFor(() =>
      expect(within(list).getByText('Lançar o site')).toBeVisible(),
    )
    await expect(within(list).queryByText('Revisar textos')).toBeNull()
    await expect(
      within(articleOf(list, 'Fechar o orçamento')).queryByRole('button', {
        name: expandLabel('Fechar o orçamento'),
      }),
    ).toBeNull()

    const toggle = within(list).getByRole('button', {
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
      expect(within(list).getByText('Revisar textos')).toBeVisible(),
    )
    await expect(
      within(list).getByRole('button', {
        name: collapseLabel('Lançar o site'),
      }),
    ).toHaveAttribute('aria-expanded', 'true')
    await expect(
      within(articleOf(list, 'Revisar textos')).getByRole('checkbox'),
    ).toHaveAttribute('aria-disabled', 'true')
    await expect(
      within(articleOf(list, 'Lançar o site')).getByRole('checkbox'),
    ).not.toHaveAttribute('aria-disabled')

    onStateChange.mockClear()
    await userEvent.click(
      within(list).getByRole('button', {
        name: collapseLabel('Lançar o site'),
      }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: [] }),
      { expanded: false, id: 't1', type: 'expand' },
    )
    await waitFor(() =>
      expect(within(list).queryByText('Revisar textos')).toBeNull(),
    )
  },
}

export const Kanban: Story = {
  args: { defaultState: { layout: 'kanban' } },
}

const subRecordsLabel = (title: string) =>
  tasksDefinition.texts.subRecordsOf.replace('{label}', title)

const openSubRecordsMenu = async (canvasElement: HTMLElement) => {
  const card = await waitFor(() => articleOf(canvasElement, 'Lançar o site'))
  await userEvent.click(
    within(card).getByRole('button', {
      name: subRecordsLabel('Lançar o site'),
    }),
  )
  return within(await screen.findByRole('menu'))
}

export const KanbanSubRecordsMenu: Story = {
  args: { defaultState: { layout: 'kanban' }, onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const card = await waitFor(() => articleOf(canvasElement, 'Lançar o site'))
    const count = within(card).getByRole('button', {
      name: subRecordsLabel('Lançar o site'),
    })
    await expect(count).toHaveTextContent('1/2')
    await expect(within(card).queryByText('Revisar textos')).toBeNull()
    await expect(
      within(articleOf(canvasElement, 'Fechar o orçamento')).getByRole(
        'button',
        { name: subRecordsLabel('Fechar o orçamento') },
      ),
    ).toHaveTextContent('0/0')

    await userEvent.click(count)
    const menu = within(await screen.findByRole('menu'))
    await expect(menu.getAllByRole('menuitem')).toHaveLength(2)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(onAction).not.toHaveBeenCalled()
    await expect(onStateChange).not.toHaveBeenCalled()
  },
}

export const KanbanCreatesSubRecord: Story = {
  args: { defaultState: { layout: 'kanban' }, onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const menu = await openSubRecordsMenu(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: tasksDefinition.texts.createSubRecord,
      }),
    )
    const dialog = within(
      await screen.findByRole('dialog', {
        name: tasksDefinition.texts.newSubRecord,
      }),
    )
    await expect(dialog.getByText('Lançar o site')).toBeInTheDocument()
    const submit = dialog.getByRole('button', {
      name: tasksDefinition.texts.createSubRecord,
    })
    await expect(submit).toBeDisabled()
    await userEvent.type(
      dialog.getByRole('textbox', {
        name: tasksDefinition.texts.subRecordTitle,
      }),
      'Testar formulário',
    )
    const assignee = dialog.getByRole('combobox', {
      name: tasksDefinition.labels.columns.assignee,
    })
    await expect(assignee).toHaveTextContent('Ana Lima')
    await userEvent.click(assignee)
    await userEvent.click(
      await screen.findByRole('option', { name: 'Rui Matos' }),
    )
    await waitFor(() => expect(assignee).toHaveTextContent('Rui Matos'))
    await expect(onAction).not.toHaveBeenCalled()

    await userEvent.click(submit)
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      parentId: 't1',
      title: 'Testar formulário',
      type: 'createSubRecord',
      values: { assignee: 'Rui Matos' },
    })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(onStateChange).not.toHaveBeenCalled()
  },
}

export const KanbanCancelsSubRecord: Story = {
  args: { defaultState: { layout: 'kanban' }, onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const menu = await openSubRecordsMenu(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: tasksDefinition.texts.createSubRecord,
      }),
    )
    const dialog = within(await screen.findByRole('dialog'))
    await userEvent.type(
      dialog.getByRole('textbox', {
        name: tasksDefinition.texts.subRecordTitle,
      }),
      'Rascunho',
    )
    await userEvent.click(
      dialog.getByRole('button', { name: labels.collection.cancel }),
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(onAction).not.toHaveBeenCalled()
    await expect(onStateChange).not.toHaveBeenCalled()
  },
}

export const KanbanSubRecordsChecklist: Story = {
  args: { defaultState: { layout: 'kanban' }, onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const menu = await openSubRecordsMenu(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: tasksDefinition.texts.viewSubRecords,
      }),
    )
    const dialog = within(
      await screen.findByRole('dialog', { name: 'Lançar o site' }),
    )
    const checklist = within(
      dialog.getByRole('region', { name: subRecordsLabel('Lançar o site') }),
    )
    await expect(
      checklist.getByRole('checkbox', { name: 'Revisar textos' }),
    ).toBeChecked()
    await waitFor(() =>
      expect(
        checklist.getByPlaceholderText(tasksDefinition.texts.addSubRecord),
      ).toBeVisible(),
    )
    const pending = checklist.getByRole('checkbox', {
      name: 'Publicar páginas',
    })
    await expect(pending).not.toBeChecked()
    await userEvent.click(pending)

    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      field: 'done',
      id: 't1-2',
      type: 'edit',
      value: true,
    })

    onAction.mockClear()
    await userEvent.type(
      checklist.getByPlaceholderText(tasksDefinition.texts.addSubRecord),
      'Avisar o time{Enter}',
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      completed: false,
      parentId: 't1',
      title: 'Avisar o time',
      type: 'createSubRecord',
    })
    await expect(screen.getByRole('dialog')).toBeVisible()
    await expect(onStateChange).not.toHaveBeenCalled()
    await userEvent.click(
      dialog.getByRole('button', { name: labels.collection.close }),
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const KanbanHidesSubRecords: Story = {
  args: {
    defaultState: {
      expandedIds: ['t1'],
      layout: 'kanban',
      showSubRecords: false,
    },
  },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    const card = await waitFor(() => articleOf(canvasElement, 'Lançar o site'))
    await expect(
      within(card).queryByRole('button', {
        name: subRecordsLabel('Lançar o site'),
      }),
    ).toBeNull()
  },
}
