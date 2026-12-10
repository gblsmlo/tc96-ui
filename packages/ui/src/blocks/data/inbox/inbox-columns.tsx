import type { DataTableColumnDef } from '@tc96/ui/patterns/data-table/data-table-features'
import { createDataTableSelectColumn } from '@tc96/ui/patterns/data-table/data-table-select-column'
import type { DataCollectionSkeletonCell } from '../shared/collection/data-collection-loading'
import {
  InboxAreaField,
  InboxDueField,
  InboxEntryField,
  type InboxFieldContext,
  InboxReadField,
  InboxReceivedField,
} from './inbox-fields'
import { inboxCategoryOf } from './inbox-options'
import type { InboxColumnId, InboxEntry } from './types'

export function createInboxColumns(
  context: InboxFieldContext,
  sizes: Partial<Record<InboxColumnId, number>> = {},
): DataTableColumnDef<InboxEntry>[] {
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

  const defaults: DataTableColumnDef<InboxEntry>[] = [
    createDataTableSelectColumn<InboxEntry>({
      getRowLabel: (entry) => labels.selectEntry(entry.title),
      selectAllLabel: labels.selectAll,
    }),
    {
      ...column('read'),
      cell: ({ row }) => (
        <InboxReadField context={context} entry={row.original} />
      ),
      enableSorting: false,
      header: () => <span className="sr-only">{labels.columns.read}</span>,
      size: 44,
    },
    {
      ...column('entry'),
      accessorFn: (entry) => entry.title,
      cell: ({ row }) => (
        <InboxEntryField context={context} entry={row.original} />
      ),
      size: 420,
    },
    {
      ...growColumn('area'),
      accessorFn: (entry) => labels.categories[inboxCategoryOf(entry.kind)],
      cell: ({ row }) => (
        <InboxAreaField context={context} entry={row.original} />
      ),
      size: 160,
    },
    {
      ...growColumn('origin'),
      accessorFn: (entry) => labels.origins[entry.origin],
      cell: ({ row }) => (
        <span className="whitespace-nowrap">
          {labels.origins[row.original.origin]}
        </span>
      ),
      size: 140,
    },
    {
      ...growColumn('reason'),
      accessorFn: (entry) => entry.reason,
      cell: ({ row }) => (
        <span className="block max-w-80 truncate text-muted-foreground">
          {row.original.reason}
        </span>
      ),
      size: 220,
    },
    {
      ...growColumn('due'),
      accessorFn: (entry) => entry.due?.label ?? null,
      cell: ({ row }) => (
        <InboxDueField context={context} entry={row.original} />
      ),
      size: 180,
    },
    {
      ...growColumn('received'),
      accessorFn: (entry) => entry.received,
      cell: ({ row }) => (
        <InboxReceivedField context={context} entry={row.original} />
      ),
      size: 120,
    },
  ]

  return defaults.map((entry) => {
    const size = entry.id ? sizes[entry.id as InboxColumnId] : undefined
    if (size === undefined) return entry
    return { ...entry, meta: { ...entry.meta, grow: false }, size }
  })
}

export const inboxColumnSkeletons: Readonly<
  Record<string, DataCollectionSkeletonCell>
> = {
  entry: 'title',
  area: 'avatar',
  origin: 'text',
  reason: 'text',
  due: 'text',
  received: 'text',
}
