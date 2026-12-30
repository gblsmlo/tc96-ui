import { cn } from '@tc96/utils'
import type { CSSProperties, ReactNode } from 'react'
import { DataListRowField } from '../../data-list/components/data-list-row'
import type { DataListColumn } from '../../data-list/components/data-list'
import type { CollectionListField } from '../lib/resolve-layout-fields'

const rowMenuWidth = 'w-8 sm:w-7'

function widthStyle(field: CollectionListField): CSSProperties | undefined {
  return field.width === undefined && field.size !== undefined
    ? { width: field.size }
    : undefined
}

export function CollectionListFields({
  fields,
  renderCell,
  rowMenu,
}: Readonly<{
  fields: readonly CollectionListField[]
  renderCell: (id: string) => ReactNode
  rowMenu: ReactNode | undefined
}>): ReactNode {
  if (fields.length === 0 && rowMenu === undefined) return null
  return (
    <DataListRowField always columns>
      {fields.map((field) => (
        <span
          className={cn('flex min-w-0 shrink-0', field.width)}
          data-column-id={field.id}
          key={field.id}
          style={widthStyle(field)}
        >
          {renderCell(field.id)}
        </span>
      ))}
      {rowMenu === undefined ? null : (
        <span
          className={cn('flex shrink-0 justify-end', rowMenuWidth)}
          data-column-id="actions"
        >
          {rowMenu}
        </span>
      )}
    </DataListRowField>
  )
}

export function collectionListColumns({
  actionsLabel,
  fields,
  rowActions,
  sortOf,
  title,
}: Readonly<{
  actionsLabel: string
  fields: readonly CollectionListField[]
  rowActions: boolean
  sortOf?: (
    id: string,
  ) => Pick<DataListColumn, 'onSort' | 'sortDirection'> | undefined
  title: { readonly id: string; readonly label: string }
}>): DataListColumn[] {
  const column = (
    id: string,
    label: ReactNode,
    className?: string,
    style?: CSSProperties,
  ) =>
    ({
      always: true,
      'data-column-id': id,
      id,
      label,
      ...sortOf?.(id),
      ...(className === undefined ? {} : { className }),
      ...(style === undefined ? {} : { style }),
    }) as DataListColumn
  return [
    column(title.id, title.label),
    ...fields.map((field) =>
      column(field.id, field.label, field.width, widthStyle(field)),
    ),
    ...(rowActions
      ? [
          column(
            'actions',
            <span className="sr-only">{actionsLabel}</span>,
            rowMenuWidth,
          ),
        ]
      : []),
  ]
}
