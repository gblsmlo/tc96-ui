'use client'

import type { RowData } from '@tanstack/react-table'
import { cn } from '@tc96/utils'
import type React from 'react'
import type { DataGridTable } from '../lib/data-grid-features'

/** Props of `DataGridSelectionSummary`; other props go to the `span`. */
export interface DataGridSelectionSummaryProps<
  TData extends RowData,
> extends Omit<React.ComponentProps<'span'>, 'children'> {
  /** Text of the count. Defaults to `{count} selected`. */
  countLabel?: (count: number) => string
  /** Table whose selected rows are counted. */
  table: DataGridTable<TData>
}

/** Live-region count of selected rows, as `N selected`. */
export function DataGridSelectionSummary<TData extends RowData>({
  className,
  countLabel = (count) => `${count} selected`,
  table,
  ...props
}: DataGridSelectionSummaryProps<TData>): React.ReactElement {
  return (
    <span
      aria-live="polite"
      className={cn(
        'px-2 text-muted-foreground text-sm tabular-nums',
        className,
      )}
      data-slot="data-grid-selection-summary"
      {...props}
    >
      {countLabel(table.getSelectedRowModel().rows.length)}
    </span>
  )
}
