'use client'

import { FunnelSimpleIcon } from '@phosphor-icons/react'
import type { RowData } from '@tanstack/react-table'
import { Button } from '@tc96/primitives/button'
import { Input } from '@tc96/primitives/input'
import { Popover, PopoverPopup, PopoverTrigger } from '@tc96/primitives/popover'
import type React from 'react'
import type { DataGridTable } from '../lib/data-grid-features'
import type { DataGridColumnMeta } from '../types'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultDataGridTexts } from '../lib/texts'

/** Texts of the `DataGridFilterMenu` popover. */
export interface DataGridFilterMenuLabels {
  /** Button that clears every filter. */
  clear: string
  /** Text under the heading. */
  description: string
  /** Accessible name of the input of a column. */
  filterColumn: (columnLabel: string) => string
  /** Placeholder of the input of a column. */
  placeholder: (columnLabel: string) => string
  /** Heading of the popover. */
  title: string
}

/** Props of `DataGridFilterMenu`. */
export interface DataGridFilterMenuProps<TData extends RowData> {
  /** Class on the trigger button. */
  className?: string
  /** Texts of the popover. Each one is by default in the language of the `LocaleProvider`, or in English. */
  labels?: Partial<DataGridFilterMenuLabels>
  /** Trigger label. Defaults to `Filter`. */
  label?: string
  /** Table whose filterable columns get an input. */
  table: DataGridTable<TData>
}

/**
 * Popover with one text input per filterable column. Each change filters that
 * column and returns to page one. Renders nothing when no column can be
 * filtered.
 */
export function DataGridFilterMenu<TData extends RowData>({
  className,
  label: labelProp,
  labels,
  table,
}: DataGridFilterMenuProps<TData>): React.ReactElement | null {
  const gridTexts = usePatternTexts('dataGrid', defaultDataGridTexts)
  const label = labelProp ?? gridTexts.filter
  const texts = { ...gridTexts.filterMenu, ...labels }
  const columns = table
    .getAllLeafColumns()
    .filter((column) => column.getCanFilter())
  if (columns.length === 0) return null

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            aria-label={label}
            className={className}
            size="sm"
            variant="ghost"
          />
        }
      >
        <FunnelSimpleIcon aria-hidden="true" />
        {label}
      </PopoverTrigger>
      <PopoverPopup align="end" aria-label={label} className="w-72">
        <div className="flex flex-col gap-3" data-slot="data-grid-filter-menu">
          <div>
            <h3 className="font-medium text-sm">{texts.title}</h3>
            <p className="text-muted-foreground text-xs">{texts.description}</p>
          </div>
          {columns.map((column) => {
            const meta = (column.columnDef.meta ?? {}) as DataGridColumnMeta
            const columnLabel = meta.label ?? column.id
            const inputId = `data-grid-filter-${column.id}`
            return (
              <label
                className="grid gap-1.5 text-sm"
                htmlFor={inputId}
                key={column.id}
              >
                <span className="font-medium">{columnLabel}</span>
                <Input
                  aria-label={texts.filterColumn(columnLabel)}
                  id={inputId}
                  onChange={(event) => {
                    const value = event.target.value
                    column.setFilterValue(value || undefined)
                    table.setPageIndex(0)
                  }}
                  placeholder={texts.placeholder(columnLabel)}
                  value={String(column.getFilterValue() ?? '')}
                />
              </label>
            )
          })}
          {table.store.state.columnFilters.length > 0 ? (
            <Button
              onClick={() => table.resetColumnFilters()}
              size="sm"
              variant="ghost"
            >
              {texts.clear}
            </Button>
          ) : null}
        </div>
      </PopoverPopup>
    </Popover>
  )
}
