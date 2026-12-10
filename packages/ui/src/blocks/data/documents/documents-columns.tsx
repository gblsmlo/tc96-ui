import type { DataTableColumnDef } from '@tc96/ui/patterns/data-table/data-table-features'
import { createDataTableSelectColumn } from '@tc96/ui/patterns/data-table/data-table-select-column'
import type { DataCollectionSkeletonCell } from '../shared/collection/data-collection-loading'
import {
  DocumentsAccessField,
  DocumentsCreatedAtField,
  DocumentsCreatedByField,
  type DocumentsFieldContext,
  DocumentsNameField,
  DocumentsSizeField,
  DocumentsTypeField,
  documentsSizeOf,
} from './documents-fields'
import { documentsTypeOf } from './documents-options'
import type { DocumentsRecord } from './types'

export function createDocumentsColumns(
  context: DocumentsFieldContext,
  selectable: boolean,
): DataTableColumnDef<DocumentsRecord>[] {
  const { labels } = context
  const column = (id: keyof typeof labels.columns) => ({
    header: labels.columns[id],
    id,
    meta: { label: labels.columns[id] },
  })
  const growColumn = (id: keyof typeof labels.columns) => ({
    ...column(id),
    meta: { grow: true, label: labels.columns[id] },
  })

  return [
    ...(selectable
      ? [
          createDataTableSelectColumn<DocumentsRecord>({
            getRowLabel: (item) => labels.selectRecord(item.name),
            selectAllLabel: labels.selectAll,
          }),
        ]
      : []),
    {
      ...column('name'),
      accessorFn: (item) => item.name,
      cell: ({ row }) => (
        <DocumentsNameField context={context} item={row.original} />
      ),
      size: 420,
    },
    {
      ...growColumn('type'),
      accessorFn: (item) => documentsTypeOf(item),
      cell: ({ row }) => (
        <DocumentsTypeField
          context={context}
          item={row.original}
          variant={context.typeVariant}
        />
      ),
      size: 150,
    },
    {
      ...growColumn('size'),
      accessorFn: (item) => documentsSizeOf(item),
      cell: ({ row }) => (
        <DocumentsSizeField context={context} item={row.original} />
      ),
      size: 110,
    },
    {
      ...growColumn('access'),
      accessorFn: (item) => item.access,
      cell: ({ row }) => (
        <DocumentsAccessField
          context={context}
          item={row.original}
          variant="plain"
        />
      ),
      size: 170,
    },
    {
      ...growColumn('createdBy'),
      accessorFn: (item) => item.createdById,
      cell: ({ row }) => (
        <DocumentsCreatedByField
          context={context}
          item={row.original}
          variant="plain"
        />
      ),
      size: 190,
    },
    {
      ...growColumn('createdAt'),
      accessorFn: (item) => item.createdAt,
      cell: ({ row }) => (
        <DocumentsCreatedAtField
          context={context}
          item={row.original}
          variant="plain"
        />
      ),
      size: 140,
    },
  ]
}

export const documentsColumnSkeletons: Readonly<
  Record<string, DataCollectionSkeletonCell>
> = {
  name: 'title',
  type: 'badge',
  size: 'text',
  access: 'badge',
  createdBy: 'avatar',
  createdAt: 'text',
}
