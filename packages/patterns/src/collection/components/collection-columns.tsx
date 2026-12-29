'use client'

import { DataTableExpandToggle } from '../../data-table/data-table-expand-toggle'
import type { DataTableColumnDef } from '../../data-table/data-table-features'
import { createDataTableRowDragColumn } from '../../data-table/data-table-row-drag-column'
import { createDataTableSelectColumn } from '../../data-table/data-table-select-column'
import { CollectionSortHeader } from '../../layout-shared/components/collection-sort-header'
import type { CollectionColumnDescription } from '../lib/resolve-collection-columns'
import { formatCollectionText } from '../lib/resolve-collection-texts'
import { useCollectionCellContext } from '../store/collection-cell-context'
import type {
  CollectionDefinition,
  CollectionRecordOf,
  CollectionTexts,
  CollectionTextsOf,
} from '../types/definition'

export type CollectionRow<D> = CollectionRecordOf<D> & object

export function recordField(record: unknown, field: string): unknown {
  return (record as Readonly<Record<string, unknown>>)[field]
}

const columnsWithoutRecordData: readonly string[] = [
  'actions',
  'drag',
  'select',
]

function CollectionColumnCell<D extends CollectionDefinition>({
  columnId,
  record,
}: Readonly<{ columnId: string; record: CollectionRow<D> }>) {
  const { cellProps, cells, marksOf } = useCollectionCellContext<D, unknown>()
  const Cell = cells[columnId]
  return Cell === undefined ? null : (
    <Cell {...cellProps} marks={marksOf(record)} record={record} />
  )
}

function CollectionRowMenuCell<D extends CollectionDefinition>({
  record,
}: Readonly<{ record: CollectionRow<D> }>) {
  return useCollectionCellContext<D, unknown>().rowMenuOf?.(record)
}

export interface CreateCollectionColumnsOptions<
  D extends CollectionDefinition,
> {
  definition: D
  descriptions: readonly CollectionColumnDescription[]
  texts: CollectionTextsOf<D>
  hasRowMenu: boolean
  onHeaderSort: (sortId: string) => void
}

/** The table mounts each `cell` function as a component, so a new function remounts every cell and drops the focus inside it: a value that changes with the records is read from `CollectionCellContext`, never taken here. */
export function createCollectionColumns<D extends CollectionDefinition>({
  definition,
  descriptions,
  hasRowMenu,
  onHeaderSort,
  texts,
}: Readonly<CreateCollectionColumnsOptions<D>>): DataTableColumnDef<
  CollectionRow<D>
>[] {
  const resolved: CollectionTexts = texts
  const drag = definition.reorder
    ? [
        createDataTableRowDragColumn<CollectionRow<D>>({
          getHandleLabel: (record) =>
            formatCollectionText(resolved.reorder.handle, {
              label: String(recordField(record, definition.record.label)),
            }),
          headerLabel: resolved.reorder.column,
        }),
      ]
    : []
  const select = definition.selection
    ? [
        createDataTableSelectColumn<CollectionRow<D>>({
          getRowLabel: (record) =>
            formatCollectionText(resolved.selectRecord, {
              label: String(recordField(record, definition.record.label)),
            }),
          selectAllLabel: resolved.selectAll,
        }),
      ]
    : []

  const headerOf = (
    description: CollectionColumnDescription,
  ): DataTableColumnDef<CollectionRow<D>>['header'] => {
    if (description.headerHidden) {
      return () => <span className="sr-only">{description.label}</span>
    }
    const { sort } = description
    if (sort === undefined) return description.label
    return ({ column }) => (
      <CollectionSortHeader
        align={description.align}
        direction={column.getIsSorted()}
        label={description.label}
        onSort={() => onHeaderSort(sort)}
      />
    )
  }

  const toggleLabelOf = (record: CollectionRow<D>, expanded: boolean) =>
    formatCollectionText(
      expanded ? resolved.collapseRecord : resolved.expandRecord,
      { label: String(recordField(record, definition.record.label)) },
    )

  const columns = descriptions.map(
    (description): DataTableColumnDef<CollectionRow<D>> => {
      return {
        cell: ({ column, row, table }) => {
          const content = (
            <CollectionColumnCell<D>
              columnId={description.id}
              record={row.original}
            />
          )
          const holdsTheTree =
            table.options.enableExpanding === true &&
            table
              .getVisibleLeafColumns()
              .find(({ id }) => !columnsWithoutRecordData.includes(id))?.id ===
              column.id
          return holdsTheTree ? (
            <DataTableExpandToggle
              getLabel={(current, expanded) =>
                toggleLabelOf(current.original, expanded)
              }
              row={row}
            >
              {content}
            </DataTableExpandToggle>
          ) : (
            content
          )
        },
        header: headerOf(description),
        id: description.id,
        meta: {
          align: description.align,
          grow: description.grow,
          label: description.label,
          skeleton: description.skeleton,
        },
        ...(description.size === undefined ? {} : { size: description.size }),
      }
    },
  )

  const rowMenu: DataTableColumnDef<CollectionRow<D>>[] = !hasRowMenu
    ? []
    : [
        {
          cell: ({ row }) => <CollectionRowMenuCell<D> record={row.original} />,
          enableHiding: false,
          header: () => <span className="sr-only">{resolved.actions}</span>,
          id: 'actions',
          meta: { align: 'end', label: resolved.actions, skeleton: 'none' },
          size: 56,
        },
      ]

  return [...drag, ...select, ...columns, ...rowMenu]
}
