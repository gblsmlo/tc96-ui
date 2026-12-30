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
  DataListRow,
  DataListRowBody,
  DataListRowExpandToggle,
  DataListRowOpenTrigger,
  DataListRowSelect,
  DataListRowTitle,
  DataListRowTrailing,
  defineCollectionParts,
} from '@tc96/patterns'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'

import { assignees, taskRows, tasksView } from '../fixtures/sub-record-tasks'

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
    <DataListRow selected={selected}>
      <DataListRowSelect
        aria-label={`Selecionar ${record.title}`}
        checked={selected}
        disabled={!selectable}
        onCheckedChange={(checked) => onSelectedChange?.(checked === true)}
      />
      <DataListRowExpandToggle />
      <DataListRowBody>
        <DataListRowTitle>
          <DataListRowOpenTrigger
            onClick={() => report({ id: record.id, type: 'open' })}
          >
            {record.title}
          </DataListRowOpenTrigger>
        </DataListRowTitle>
      </DataListRowBody>
      <DataListRowTrailing>{fields}</DataListRowTrailing>
    </DataListRow>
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
