'use client'

import { DataGridPagination } from '@tc96/ui/patterns/data-grid/components/data-grid-pagination'
import { DataTable } from '@tc96/ui/patterns/data-table/data-table'
import { useDataTable } from '@tc96/ui/patterns/data-table/use-data-table'
import {
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import { useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import {
  createTableFormatter,
  defaultTableLocale,
} from '../shared/table/format'
import { TableFrame } from '../shared/table/table-frame'
import { tableLoadState } from '../shared/table/table-load-state'
import {
  pageSizeChoices,
  sortFromSorting,
  sortingFromSort,
  visibilityFromState,
} from '../shared/table/table-state'
import { TableToolbar } from '../shared/table/table-toolbar'
import { resolveMarketingLabels } from './labels'
import { createMarketingColumns } from './marketing-columns'
import { MarketingSkeleton } from './marketing-skeleton'
import { MarketingToolbar } from './marketing-toolbar'
import type {
  MarketingCampaign,
  MarketingColumnVisibility,
  MarketingProps,
} from './types'

const defaultPageSizeOptions = [10, 20, 50]

/**
 * A campaign performance screen on the collection Data Table, a semantic
 * `<table>`: a toolbar that carries the title, the count and the period, the
 * search, one Configurações menu and the Exportar and Nova campanha buttons, and
 * a table with the spend, the conversions, an in-cell trend line, the CPA, the
 * ROAS against its target and the share of new buyers. Reach for it on an
 * analytics screen where each row carries several metrics to compare.
 *
 * It is a section, not a page: it renders no `main` landmark. Numbers arrive
 * raw and are formatted with `locale` and `currency`; the block sums nothing.
 */
export function Marketing({
  campaigns,
  className,
  columnVisibility,
  currency,
  density = 'medium',
  error,
  labels: labelsProp,
  locale = defaultTableLocale,
  onColumnVisibilityChange,
  onCreate,
  onDensityChange,
  onExport,
  onRetry,
  onRowAction,
  onSortChange,
  pageSize = 10,
  pageSizeOptions = defaultPageSizeOptions,
  pending,
  period,
  rowActions,
  sort,
}: Readonly<MarketingProps>) {
  const labels = useMemo(() => resolveMarketingLabels(labelsProp), [labelsProp])
  const formatter = useMemo(
    () => createTableFormatter({ currency, locale }),
    [currency, locale],
  )
  const rowActionRef = useRef(onRowAction)
  useLayoutEffect(() => {
    rowActionRef.current = onRowAction
  })
  const handleRowAction = useCallback(
    (actionId: string, campaignId: string) =>
      rowActionRef.current?.(actionId, campaignId),
    [],
  )
  const hasRowMenu = Boolean(onRowAction)
  const columns = useMemo(
    () =>
      createMarketingColumns({
        formatter,
        labels,
        onRowAction: hasRowMenu ? handleRowAction : undefined,
        rowActions,
      }),
    [formatter, handleRowAction, hasRowMenu, labels, rowActions],
  )

  const controlledSorting = useMemo(
    () => (sort === undefined ? undefined : sortingFromSort(sort)),
    [sort],
  )
  const { table } = useDataTable<MarketingCampaign>({
    columns,
    data: campaigns,
    density,
    onDensityChange,
    enablePagination: true,
    enableSorting: true,
    getRowId: (campaign) => campaign.id,
    pageSize,
    sorting: controlledSorting,
    onSortingChange: onSortChange
      ? (sorting) => onSortChange(sortFromSorting(sorting))
      : undefined,
    columnVisibility: columnVisibility as MarketingColumnVisibility | undefined,
    onColumnVisibilityChange: onColumnVisibilityChange
      ? (visibility) =>
          onColumnVisibilityChange(visibilityFromState(visibility))
      : undefined,
    tableOptions: {
      initialState: { columnVisibility: columnVisibility ?? {} },
    },
  })

  const loadState = tableLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <MarketingSkeleton label={labels.loading} />,
  })

  const activeInView = table
    .getFilteredRowModel()
    .rows.filter((row) => row.original.status === 'active').length
  const description = labels.subtitle(
    campaigns.length,
    activeInView,
    labels.period(
      formatter.shortDate(period.from),
      formatter.shortDate(period.to),
    ),
  )

  return (
    <TableFrame
      className={className}
      data-block="marketing"
      title={labels.title}
      toolbar={
        loadState ? (
          <TableToolbar
            aria-label={labels.toolbar}
            left={
              <CollectionToolbarHeading>
                <CollectionToolbarTitle>{labels.title}</CollectionToolbarTitle>
              </CollectionToolbarHeading>
            }
          />
        ) : (
          <MarketingToolbar
            description={description}
            labels={labels}
            onCreate={onCreate}
            onExport={onExport}
            table={table}
          />
        )
      }
    >
      {loadState ?? (
        <div className="grid gap-2">
          <DataTable
            aria-label={labels.title}
            emptyMessage={labels.empty}
            table={table}
          />
          <DataGridPagination
            pageSizeLabel={labels.pageSize}
            pageSizeOptions={pageSizeChoices(pageSizeOptions, pageSize)}
            table={table}
          />
        </div>
      )}
    </TableFrame>
  )
}
