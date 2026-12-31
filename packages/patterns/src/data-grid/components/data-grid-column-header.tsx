'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import { flexRender, type RowData } from '@tanstack/react-table'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuTrigger } from '@tc96/primitives/menu'
import { cn } from '@tc96/utils'
import { CollectionSortHeader } from '../../layout-shared/components/collection-sort-header'
import { HEADER_ALIGN } from '../lib/constants'
import type { DataGridHeader } from '../lib/data-grid-features'
import type { DataGridColumnMeta } from '../types'
import { DataGridColumnHeaderLabel } from './data-grid-column-header-label'
import {
  DataGridColumnMenu,
  type DataGridColumnMenuLabels,
} from './data-grid-column-menu'
import { DataGridResizeHandle } from './data-grid-resize-handle'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultDataGridTexts } from '../lib/texts'
import { defaultCollectionLayoutTexts } from '../../layout-shared/lib/texts'

export function DataGridColumnHeader<TData extends RowData>({
  header,
  columnMenuLabels,
  getResizeLabel: getResizeLabelProp,
}: {
  header: DataGridHeader<TData>
  columnMenuLabels?: DataGridColumnMenuLabels
  getResizeLabel?: (columnLabel: string) => string
}) {
  const texts = usePatternTexts('dataGrid', defaultDataGridTexts)
  const layoutTexts = usePatternTexts('layouts', defaultCollectionLayoutTexts)
  const getResizeLabel = getResizeLabelProp ?? layoutTexts.resizeColumn
  const { column } = header
  const meta = (column.columnDef.meta ?? {}) as DataGridColumnMeta
  const align = meta.align ?? 'start'
  const table = header.getContext().table
  const visibleLeafColumns = table.getVisibleLeafColumns()
  const isLastColumn =
    visibleLeafColumns[visibleLeafColumns.length - 1]?.id === column.id
  const canSort = column.getCanSort()
  const showMenu = canSort || column.getCanHide() || column.getCanPin()

  const title = canSort ? (
    <div className={cn('flex min-w-0 flex-1 px-1', HEADER_ALIGN[align])}>
      <CollectionSortHeader
        align={align}
        direction={column.getIsSorted()}
        label={flexRender(column.columnDef.header, header.getContext())}
        onSort={() => column.toggleSorting(column.getIsSorted() === 'asc')}
      />
    </div>
  ) : (
    <DataGridColumnHeaderLabel header={header} />
  )
  const menu = showMenu ? (
    <Menu modal={false}>
      <MenuTrigger
        aria-label={(
          columnMenuLabels?.getTriggerLabel ?? texts.columnMenu.getTriggerLabel
        )(meta.label ?? column.id)}
        className={cn(
          'absolute z-10 bg-inherit opacity-0 focus-visible:opacity-100 group-hover/column-header:opacity-100 data-popup-open:opacity-100 pointer-coarse:static pointer-coarse:opacity-100',
          align === 'end' ? 'start-1.5' : 'end-1.5',
        )}
        render={<Button size="icon-sm" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <DataGridColumnMenu
        column={column}
        labels={columnMenuLabels}
        table={table}
      />
    </Menu>
  ) : null

  return (
    <div className="group/column-header flex size-full min-w-0 items-center gap-1 bg-inherit">
      {align === 'end' ? (
        <>
          {menu}
          {title}
        </>
      ) : (
        <>
          {title}
          {menu}
        </>
      )}

      {column.getCanResize() ? (
        <DataGridResizeHandle
          column={column}
          header={header}
          isLastColumn={isLastColumn}
          label={getResizeLabel(meta.label ?? column.id)}
          table={table}
        />
      ) : null}
    </div>
  )
}
