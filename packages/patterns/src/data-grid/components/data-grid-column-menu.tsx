'use client'

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CaretUpDownIcon,
  EyeSlashIcon,
  PushPinIcon,
  PushPinSlashIcon,
} from '@phosphor-icons/react'
import type { RowData } from '@tanstack/react-table'
import { MenuItem, MenuPopup, MenuSeparator } from '@tc96/primitives/menu'
import type { DataGridColumn, DataGridTable } from '../lib/data-grid-features'
import { moveColumn } from '../lib/move-column'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultDataGridTexts } from '../lib/texts'

export interface DataGridColumnMenuLabels {
  /** Row that clears the column sort. Defaults to `Clear sort`. */
  clearSorting?: string
  /** Row that moves the column one place to the start. Defaults to `Move left`. */
  moveStart?: string
  /** Row that moves the column one place to the end. Defaults to `Move right`. */
  moveEnd?: string
  /** Row that pins the column to the start. Defaults to `Pin left`. */
  pinStart?: string
  /** Row that pins the column to the end. Defaults to `Pin right`. */
  pinEnd?: string
  /** Row that unpins a pinned column. Defaults to `Unpin column`. */
  unpin?: string
  /** Row that hides the column. Defaults to `Hide column`. */
  hide?: string
  /** Accessible name of the button beside the column title that opens the menu. Defaults to `Options for column {column}`. */
  getTriggerLabel?: (columnLabel: string) => string
}

export interface DataGridColumnMenuProps<TData extends RowData> {
  column: DataGridColumn<TData>
  table: DataGridTable<TData>
  labels?: DataGridColumnMenuLabels
}

export function DataGridColumnMenu<TData extends RowData>({
  column,
  table,
  labels,
}: DataGridColumnMenuProps<TData>) {
  const texts = usePatternTexts('dataGrid', defaultDataGridTexts)
  const text = { ...texts.columnMenu, ...labels }
  const canHide = column.getCanHide()
  const canPin = column.getCanPin()

  return (
    <MenuPopup align="end">
      {column.getIsSorted() ? (
        <>
          <MenuItem onClick={() => column.clearSorting()}>
            <CaretUpDownIcon aria-hidden="true" />
            {text.clearSorting}
          </MenuItem>
          <MenuSeparator />
        </>
      ) : null}
      <MenuItem onClick={() => moveColumn(table, column.id, -1)}>
        <ArrowLeftIcon aria-hidden="true" />
        {text.moveStart}
      </MenuItem>
      <MenuItem onClick={() => moveColumn(table, column.id, 1)}>
        <ArrowRightIcon aria-hidden="true" />
        {text.moveEnd}
      </MenuItem>
      {canPin ? (
        <>
          <MenuSeparator />
          {column.getIsPinned() ? (
            <MenuItem onClick={() => column.pin(false)}>
              <PushPinSlashIcon aria-hidden="true" />
              {text.unpin}
            </MenuItem>
          ) : (
            <>
              <MenuItem onClick={() => column.pin('start')}>
                <PushPinIcon aria-hidden="true" />
                {text.pinStart}
              </MenuItem>
              <MenuItem onClick={() => column.pin('end')}>
                <PushPinIcon aria-hidden="true" />
                {text.pinEnd}
              </MenuItem>
            </>
          )}
        </>
      ) : null}
      {canHide ? (
        <>
          <MenuSeparator />
          <MenuItem onClick={() => column.toggleVisibility(false)}>
            <EyeSlashIcon aria-hidden="true" />
            {text.hide}
          </MenuItem>
        </>
      ) : null}
    </MenuPopup>
  )
}
