import type { CollectionDefinition } from '../types/definition'

export interface CollectionListField {
  readonly id: string
  readonly label: string
  readonly width: string | undefined
  readonly size: number | undefined
}

export interface CollectionListFields {
  readonly title: { readonly id: string; readonly label: string } | undefined
  readonly fields: readonly CollectionListField[]
  readonly declared: boolean
}

export function resolveListFields(
  definition: CollectionDefinition,
): CollectionListFields {
  const { columns, labels, layouts, record } = definition
  const labelOf = (id: string) => labels.columns[id] ?? id
  const titleColumn =
    columns.find((column) => column.id === record.label) ?? columns[0]
  const list = layouts.list
  const declared = list !== undefined && list !== true
  const entries = declared
    ? list.fields
    : columns
        .filter((column) => column.id !== titleColumn?.id)
        .map((column) => ({ id: column.id }))
  return {
    declared,
    fields: entries.map((field) => ({
      id: field.id,
      label: labelOf(field.id),
      size: columns.find((column) => column.id === field.id)?.size,
      width: 'width' in field ? field.width : undefined,
    })),
    title:
      titleColumn === undefined
        ? undefined
        : { id: titleColumn.id, label: labelOf(titleColumn.id) },
  }
}

export function visibleListFields(
  fields: readonly CollectionListField[],
  visibleColumns: readonly string[],
  groupBy: string | null,
): readonly CollectionListField[] {
  return fields.filter(
    ({ id }) => id !== groupBy && visibleColumns.includes(id),
  )
}
