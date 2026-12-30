'use client'

import { CollectionKanbanCard } from '@tc96/patterns/collection/composition/collection-record/collection-kanban-card'
import { CollectionListRow } from '@tc96/patterns/collection/composition/collection-record/collection-list-row'
import type { CollectionRecordProps } from '@tc96/patterns/collection/parts'
import { TasksCompleteToggle } from './tasks-cells'
import type { tasksDefinition } from './tasks-definition'
import type { TasksPartsOptions } from './types'

type TasksRecordProps = CollectionRecordProps<
  typeof tasksDefinition,
  TasksPartsOptions
>

/** Renders a task as a list row, with the complete toggle before the title when the parts options set `completable`. */
export function TasksListRow(props: TasksRecordProps) {
  return (
    <CollectionListRow
      {...props}
      leading={
        props.options.completable ? <TasksCompleteToggle {...props} /> : null
      }
    />
  )
}

/** Renders a task as a Kanban card, with the project as caption. */
export function TasksKanbanCard(props: TasksRecordProps) {
  const { catalogs, record, visibleColumns } = props
  const kind = visibleColumns.includes('kind')
    ? catalogs.kinds?.find((item) => item.id === record.kindId)
    : undefined
  return <CollectionKanbanCard {...props} caption={kind?.label} />
}
