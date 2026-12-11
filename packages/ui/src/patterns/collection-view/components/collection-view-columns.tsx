'use client'

import type { ReactNode } from 'react'
import { DataTableExpandToggle } from '../../data-table/data-table-expand-toggle'
import type { DataTableColumnDef } from '../../data-table/data-table-features'
import { createDataTableRowDragColumn } from '../../data-table/data-table-row-drag-column'
import { createDataTableSelectColumn } from '../../data-table/data-table-select-column'
import type { CollectionViewColumnDescription } from '../lib/resolve-collection-view-columns'
import { formatCollectionViewText } from '../lib/resolve-collection-view-texts'
import type {
  CollectionViewInput,
  CollectionViewRecordOf,
  CollectionViewTexts,
  CollectionViewTextsOf,
} from '../types/definition'
import type {
  CollectionViewCatalogsOf,
  CollectionViewCell,
  CollectionViewCellProps,
  CollectionViewIcon,
} from '../types/parts'
import type { CollectionViewAction } from '../types/state'
import { CollectionViewSortHeader } from './collection-view-sort-header'

export type CollectionViewRow<D> = CollectionViewRecordOf<D> & object

export function recordField(record: unknown, field: string): unknown {
  return (record as Readonly<Record<string, unknown>>)[field]
}

const columnsWithoutRecordData: readonly string[] = [
  'actions',
  'drag',
  'select',
]

export interface CreateCollectionViewColumnsOptions<
  D extends CollectionViewInput,
  TOptions,
> {
  definition: D
  descriptions: readonly CollectionViewColumnDescription[]
  cells: Readonly<Record<string, CollectionViewCell<D, TOptions> | undefined>>
  texts: CollectionViewTextsOf<D>
  catalogs: CollectionViewCatalogsOf<D>
  icons: Readonly<Record<string, CollectionViewIcon | undefined>>
  options: TOptions
  locale: string
  timeZone: string | undefined
  report: (action: CollectionViewAction<D>) => void
  rowMenuOf: ((record: CollectionViewRow<D>) => ReactNode) | undefined
  onHeaderSort: (sortId: string) => void
}

export function createCollectionViewColumns<
  D extends CollectionViewInput,
  TOptions,
>({
  catalogs,
  cells,
  definition,
  descriptions,
  icons,
  locale,
  onHeaderSort,
  options,
  report,
  rowMenuOf,
  texts,
  timeZone,
}: Readonly<
  CreateCollectionViewColumnsOptions<D, TOptions>
>): DataTableColumnDef<CollectionViewRow<D>>[] {
  const resolved: CollectionViewTexts = texts
  const labels = definition.labels as CollectionViewCellProps<
    D,
    TOptions
  >['labels']
  const drag = definition.reorder
    ? [
        createDataTableRowDragColumn<CollectionViewRow<D>>({
          getHandleLabel: (record) =>
            formatCollectionViewText(resolved.reorder.handle, {
              label: String(recordField(record, definition.record.label)),
            }),
          headerLabel: resolved.reorder.column,
        }),
      ]
    : []
  const select = definition.selection
    ? [
        createDataTableSelectColumn<CollectionViewRow<D>>({
          getRowLabel: (record) =>
            formatCollectionViewText(resolved.selectRecord, {
              label: String(recordField(record, definition.record.label)),
            }),
          selectAllLabel: resolved.selectAll,
        }),
      ]
    : []

  const headerOf = (
    description: CollectionViewColumnDescription,
  ): DataTableColumnDef<CollectionViewRow<D>>['header'] => {
    if (description.headerHidden) {
      return () => <span className="sr-only">{description.label}</span>
    }
    const { sort } = description
    if (sort === undefined) return description.label
    return ({ column }) => (
      <CollectionViewSortHeader
        align={description.align}
        direction={column.getIsSorted()}
        label={description.label}
        onSort={() => onHeaderSort(sort)}
      />
    )
  }

  const toggleLabelOf = (record: CollectionViewRow<D>, expanded: boolean) =>
    formatCollectionViewText(
      expanded ? resolved.collapseRecord : resolved.expandRecord,
      { label: String(recordField(record, definition.record.label)) },
    )

  const columns = descriptions.map(
    (description): DataTableColumnDef<CollectionViewRow<D>> => {
      const Cell = cells[description.id]
      return {
        cell: ({ column, row, table }) => {
          const content =
            Cell === undefined ? null : (
              <Cell
                catalogs={catalogs}
                icons={icons}
                labels={labels}
                locale={locale}
                options={options}
                record={row.original}
                report={report}
                texts={texts}
                timeZone={timeZone}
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

  const rowMenu: DataTableColumnDef<CollectionViewRow<D>>[] =
    rowMenuOf === undefined
      ? []
      : [
          {
            cell: ({ row }) => rowMenuOf(row.original),
            enableHiding: false,
            header: () => <span className="sr-only">{resolved.actions}</span>,
            id: 'actions',
            meta: { align: 'end', label: resolved.actions, skeleton: 'none' },
            size: 56,
          },
        ]

  return [...drag, ...select, ...columns, ...rowMenu]
}
