import {
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  type CollectionRecordProps,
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
  collectionType,
  defineCollection,
  defineCollectionParts,
} from '@tc96/patterns'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'

interface SubRecordTask {
  readonly assignee: string
  readonly done: boolean
  readonly id: string
  readonly subtasks?: readonly SubRecordTask[]
  readonly title: string
}

const assignees = ['Ana Lima', 'Marina Costa', 'Paulo Reis', 'Rui Matos']

export const tasksView = defineCollection({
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
    type: collectionType<SubRecordTask>(),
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

type TaskCellProps = CollectionCellProps<typeof tasksView>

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

type TaskRecordProps = CollectionRecordProps<typeof tasksView>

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

const tasksParts = defineCollectionParts(tasksView, {
  cells: { assignee: AssigneeCell, title: TitleCell },
  records: { kanban: TaskCard, list: TaskRow },
})

const taskRows: readonly SubRecordTask[] = [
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

type SubRecordTasksProps = CollectionProps<typeof tasksView>

export function SubRecordTasks(
  props: Omit<SubRecordTasksProps, 'definition' | 'parts' | 'records'>,
) {
  return (
    <Collection
      locale="pt-BR"
      {...props}
      definition={tasksView}
      parts={tasksParts}
      records={taskRows}
    />
  )
}
