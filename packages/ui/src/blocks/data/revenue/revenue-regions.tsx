'use client'

import { DataTable } from '@tc96/ui/patterns/data-table/data-table'
import type { DataTableGroupCellContext } from '@tc96/ui/patterns/data-table/data-table-group-row'
import { useDataTable } from '@tc96/ui/patterns/data-table/use-data-table'
import {
  CollectionToolbarDescription,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import { useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import { createTableFormatter } from '../shared/table/format'
import { TableFrame } from '../shared/table/table-frame'
import { tableLoadState } from '../shared/table/table-load-state'
import { TableToolbar } from '../shared/table/table-toolbar'
import { sortByRegion, summarizeRegion } from './region-summary'
import {
  createRevenueRegionsColumns,
  RevenueRegionsNrr,
} from './revenue-regions-columns'
import { resolveRevenueRegionsLabels } from './revenue-regions-labels'
import { RevenueRegionsSkeleton } from './revenue-regions-skeleton'
import { RevenueRegionsToolbar } from './revenue-regions-toolbar'
import type { RevenueRegionsAccount, RevenueRegionsProps } from './types'

/**
 * A revenue book grouped by region on the collection Data Table (a semantic
 * `<table>`, the `table` layout): one toolbar with the title, the description,
 * the search, the Exibição menu, Expandir tudo or Recolher tudo and Exportar, and a
 * table whose region rows
 * carry their subtotals under the ARR, NRR and renewal columns and the region
 * description under the owner. Reach for it on a revenue, retention or
 * territory screen where accounts roll up into named groups.
 *
 * It is a section, not a page: it renders no `main` landmark. Numbers arrive
 * raw and are formatted with `locale` and `currency`.
 */
export function RevenueRegions({
  accounts,
  className,
  collapsedRegionIds,
  currency,
  density = 'medium',
  error,
  labels: labelsProp,
  locale,
  onCollapsedRegionIdsChange,
  onDensityChange,
  onExport,
  onRetry,
  onRowAction,
  pending,
  regions,
  rowActions,
}: Readonly<RevenueRegionsProps>) {
  const labels = useMemo(
    () => resolveRevenueRegionsLabels(labelsProp),
    [labelsProp],
  )
  const formatter = useMemo(
    () => createTableFormatter({ currency, locale }),
    [currency, locale],
  )
  const rowActionRef = useRef(onRowAction)
  useLayoutEffect(() => {
    rowActionRef.current = onRowAction
  })
  const handleRowAction = useCallback(
    (actionId: string, accountId: string) =>
      rowActionRef.current?.(actionId, accountId),
    [],
  )
  const hasRowMenu = Boolean(onRowAction)
  const columns = useMemo(
    () =>
      createRevenueRegionsColumns({
        formatter,
        labels,
        locale,
        onRowAction: hasRowMenu ? handleRowAction : undefined,
        rowActions,
      }),
    [formatter, handleRowAction, hasRowMenu, labels, locale, rowActions],
  )

  const regionIndex = useMemo(() => {
    const byId = new Map(regions.map((region) => [region.id, region]))
    const byLabel = new Map(regions.map((region) => [region.label, region]))
    return { byId, byLabel }
  }, [regions])
  const rows = useMemo(
    () =>
      sortByRegion(
        accounts,
        regions.map((region) => region.id),
      ),
    [accounts, regions],
  )
  const presentRegionIds = useMemo(() => {
    const ids = new Set(accounts.map((account) => account.regionId))
    return regions
      .filter((region) => ids.has(region.id))
      .map((region) => region.id)
  }, [accounts, regions])

  const getRowGroup = useCallback(
    (account: RevenueRegionsAccount) =>
      regionIndex.byId.get(account.regionId)?.label ?? null,
    [regionIndex],
  )
  const collapsedGroupIds = useMemo(
    () =>
      collapsedRegionIds?.flatMap((id) => {
        const region = regionIndex.byId.get(id)
        return region ? [region.label] : []
      }),
    [collapsedRegionIds, regionIndex],
  )
  const handleCollapsedGroupIdsChange = useCallback(
    (groups: readonly string[]) =>
      onCollapsedRegionIdsChange?.(
        groups.flatMap((group) => {
          const region = regionIndex.byLabel.get(group)
          return region ? [region.id] : []
        }),
      ),
    [onCollapsedRegionIdsChange, regionIndex],
  )
  const allCollapsed =
    presentRegionIds.length > 0 &&
    presentRegionIds.every((id) => collapsedRegionIds?.includes(id))

  const renderGroupCell = useCallback(
    ({
      column,
      group,
      rows: groupRows,
    }: DataTableGroupCellContext<RevenueRegionsAccount>) => {
      if (column.id === 'owner')
        return (
          <span className="truncate font-normal text-muted-foreground">
            {regionIndex.byLabel.get(group)?.description}
          </span>
        )
      if (column.id !== 'arr' && column.id !== 'nrr' && column.id !== 'renewal')
        return null
      const totals = summarizeRegion(groupRows.map((row) => row.original))
      if (column.id === 'arr')
        return (
          <span className="font-semibold tabular-nums" data-subtotal="arr">
            {formatter.money(totals.arr)}
          </span>
        )
      if (column.id === 'nrr')
        return totals.nrr === null ? null : (
          <span data-subtotal="nrr">
            <RevenueRegionsNrr
              formatter={formatter}
              labels={labels}
              value={totals.nrr}
            />
          </span>
        )
      return totals.nextRenewal ? (
        <span className="font-normal tabular-nums" data-subtotal="renewal">
          {labels.nextRenewal(formatter.date(totals.nextRenewal))}
        </span>
      ) : null
    },
    [formatter, labels, regionIndex],
  )

  const { table } = useDataTable<RevenueRegionsAccount>({
    columns,
    data: rows,
    density,
    enableSorting: false,
    getRowId: (account) => account.id,
    onDensityChange,
  })

  const loadState = tableLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <RevenueRegionsSkeleton label={labels.loading} />,
  })

  return (
    <TableFrame
      className={className}
      data-block="revenue"
      title={labels.title}
      toolbar={
        loadState ? (
          <TableToolbar
            aria-label={labels.toolbar}
            left={
              <CollectionToolbarHeading>
                <CollectionToolbarTitle>{labels.title}</CollectionToolbarTitle>
                <CollectionToolbarDescription>
                  {labels.description}
                </CollectionToolbarDescription>
              </CollectionToolbarHeading>
            }
          />
        ) : (
          <RevenueRegionsToolbar
            allCollapsed={allCollapsed}
            labels={labels}
            onExport={onExport}
            onToggleAll={
              onCollapsedRegionIdsChange
                ? () =>
                    onCollapsedRegionIdsChange(
                      allCollapsed ? [] : presentRegionIds,
                    )
                : undefined
            }
            table={table}
          />
        )
      }
    >
      {loadState ?? (
        <DataTable
          aria-label={labels.title}
          collapsedGroupIds={collapsedGroupIds}
          emptyMessage={labels.empty}
          getGroupToggleLabel={labels.groupToggle}
          getRowGroup={getRowGroup}
          onCollapsedGroupIdsChange={
            onCollapsedRegionIdsChange
              ? handleCollapsedGroupIdsChange
              : undefined
          }
          renderGroupCell={renderGroupCell}
          table={table}
        />
      )}
    </TableFrame>
  )
}
