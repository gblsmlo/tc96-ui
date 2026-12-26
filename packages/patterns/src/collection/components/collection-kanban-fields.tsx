import type { ReactNode } from 'react'
import {
  KanbanCardField,
  KanbanCardFieldLabel,
  KanbanCardFieldValue,
} from '../../kanban-card/components/kanban-card'
import type { CollectionKanbanField } from '../lib/resolve-layout-fields'

export function CollectionKanbanFields({
  fields,
  iconOf,
  renderCell,
}: Readonly<{
  fields: readonly CollectionKanbanField[]
  iconOf: (id: string) => ReactNode
  renderCell: (id: string) => ReactNode
}>): ReactNode {
  return fields.map((field) => (
    <KanbanCardField data-column-id={field.id} key={field.id}>
      <KanbanCardFieldLabel>
        {iconOf(field.id)}
        {field.label}
      </KanbanCardFieldLabel>
      <KanbanCardFieldValue interactive={field.interactive}>
        {renderCell(field.id)}
      </KanbanCardFieldValue>
    </KanbanCardField>
  ))
}
