'use client'

import type { CollectionRecordProps } from '@tc96/patterns/collection/parts'
import {
  ListRow,
  ListRowBody,
  ListRowHeader,
  ListRowLeading,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowTitle,
  ListRowTrailing,
} from '@tc96/patterns/list-view/components/list-row'
import { IconLabelProperty } from '@tc96/patterns/properties/display/icon-label/icon-label-property'
import { DataCollectionKanbanCard } from '../shared/collection/data-collection-record-parts'
import {
  TasksAssigneesCell,
  type TasksCellProps,
  TasksDueCell,
  TasksPriorityCell,
  TasksStatusMenu,
  TasksTagsCell,
} from './tasks-cells'
import type { tasksDefinition } from './tasks-definition'
import type { TasksPartsOptions } from './types'

type TasksRecordProps = CollectionRecordProps<
  typeof tasksDefinition,
  TasksPartsOptions
>

const STATUS_MENU_SIZE = 16

export const tasksListHeader = (groupBy: string | null) => ({
  selection: groupBy === 'status' ? {} : { mediaSize: STATUS_MENU_SIZE },
})

const cardFields = [
  { Cell: TasksDueCell, id: 'due' },
  { Cell: TasksPriorityCell, id: 'priority' },
  { Cell: TasksAssigneesCell, id: 'assignees' },
  { Cell: TasksTagsCell, id: 'tags' },
] as const

const openLabelOf = ({ record, texts }: TasksCellProps) =>
  texts.openRecord.replace('{label}', record.title)

/** Renders a task as a list row: the select box, the status menu, the title that opens it and the `fields` the collection draws from `layouts.list`, each editable in place. */
export function TasksListRow(props: TasksRecordProps) {
  const { fields, groupBy, onSelectedChange, record, report, selected, texts } =
    props
  return (
    <ListRow data-slot="tasks-row" interactive selected={selected}>
      {onSelectedChange || groupBy !== 'status' ? (
        <ListRowLeading>
          {onSelectedChange ? (
            <ListRowSelect
              aria-label={texts.selectRecord.replace('{label}', record.title)}
              checked={selected}
              onCheckedChange={(checked) => onSelectedChange(checked === true)}
            />
          ) : null}
          {groupBy === 'status' ? null : <TasksStatusMenu {...props} />}
        </ListRowLeading>
      ) : null}
      <ListRowBody>
        <ListRowHeader>
          <ListRowTitle>
            <IconLabelProperty
              className="gap-2 font-medium text-foreground"
              label={
                <ListRowOpenTrigger
                  aria-label={openLabelOf(props)}
                  onClick={() => report({ id: record.id, type: 'open' })}
                >
                  {record.title}
                </ListRowOpenTrigger>
              }
              variant="plain"
            />
          </ListRowTitle>
        </ListRowHeader>
      </ListRowBody>
      <ListRowTrailing>{fields}</ListRowTrailing>
    </ListRow>
  )
}

/** Renders a task as a Kanban card: the title that opens it, the project as caption and the visible fields, each editable in place. */
export function TasksKanbanCard(props: TasksRecordProps) {
  const { catalogs, labels, record, report, visibleColumns } = props
  const kind = visibleColumns.includes('kind')
    ? catalogs.kinds?.find((item) => item.id === record.kindId)
    : undefined
  return (
    <DataCollectionKanbanCard
      caption={kind ? [kind.label] : []}
      fields={cardFields
        .filter(({ id }) => visibleColumns.includes(id))
        .map(({ Cell, id }) => ({
          id,
          interactive: true,
          label: labels.columns[id],
          value: <Cell {...props} />,
        }))}
      onOpen={() => report({ id: record.id, type: 'open' })}
      openLabel={openLabelOf(props)}
      title={record.title}
    />
  )
}
