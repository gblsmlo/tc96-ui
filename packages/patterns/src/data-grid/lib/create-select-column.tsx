'use client'

import type { RowData } from '@tanstack/react-table'
import {
  SelectAllCheckbox,
  SelectRecordCheckbox,
} from '../../layout-shared/components/select-checkbox'
import type { DataGridColumnDef } from './data-grid-features'

/** Options of `createDataGridSelectColumn`. */
export interface CreateDataGridSelectColumnOptions<TData extends RowData> {
  /**
   * Shows the row number (`row.index + 1`) behind the checkbox. Defaults to
   * true.
   */
  showRowNumbers?: boolean
  /** Column width in pixels. Defaults to 44. */
  size?: number
  /** Accessible name of the select-all checkbox. Defaults to `Select all records`. */
  selectAllLabel?: string
  /** Accessible name of a row checkbox. Defaults to `Select record`. */
  getRowLabel?: (row: TData) => string
}

/**
 * Builds the `select` column: a header checkbox for the page and a per-row
 * checkbox. Unless `showRowNumbers` is false, a row shows its number until
 * hover, focus or selection swaps it for the checkbox.
 */
export function createDataGridSelectColumn<TData extends RowData>(
  options: CreateDataGridSelectColumnOptions<TData> = {},
): DataGridColumnDef<TData> {
  const showRowNumbers = options.showRowNumbers ?? true

  return {
    id: 'select',
    meta: { align: 'center', skeleton: 'none' },
    size: options.size ?? 44,
    enableSorting: false,
    enableHiding: false,
    enablePinning: false,
    enableResizing: false,
    header: ({ table }) => (
      <div className="flex items-center justify-center">
        <SelectAllCheckbox
          aria-label={options.selectAllLabel}
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={
            table.getIsSomePageRowsSelected() &&
            !table.getIsAllPageRowsSelected()
          }
          onCheckedChange={(checked) =>
            table.toggleAllPageRowsSelected(Boolean(checked))
          }
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="group/marker relative flex size-full items-center justify-center">
        {showRowNumbers ? (
          <span
            aria-hidden="true"
            className="pointer-coarse:opacity-0 text-muted-foreground text-xs tabular-nums group-hover/marker:opacity-0 group-focus-within/marker:opacity-0 group-data-[state=selected]:opacity-0"
            data-slot="data-grid-row-marker"
          >
            {row.index + 1}
          </span>
        ) : null}
        <SelectRecordCheckbox
          aria-label={options.getRowLabel?.(row.original)}
          checked={row.getIsSelected()}
          className={
            showRowNumbers
              ? 'pointer-coarse:opacity-100 absolute opacity-0 group-hover/marker:opacity-100 group-focus-within/marker:opacity-100 data-checked:opacity-100'
              : undefined
          }
          disabled={!row.getCanSelect()}
          onCheckedChange={(checked) => row.toggleSelected(Boolean(checked))}
        />
      </div>
    ),
  }
}
