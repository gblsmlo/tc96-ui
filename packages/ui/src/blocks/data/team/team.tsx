'use client'

import { DataGridPagination } from '@tc96/ui/patterns/data-grid/components/data-grid-pagination'
import { DataTable } from '@tc96/ui/patterns/data-table/data-table'
import { useDataTable } from '@tc96/ui/patterns/data-table/use-data-table'
import {
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import { useMemo } from 'react'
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
import { resolveTeamLabels } from './labels'
import { createTeamColumns } from './team-columns'
import { TeamSkeleton } from './team-skeleton'
import { TeamToolbar } from './team-toolbar'
import type { TeamColumnVisibility, TeamMember, TeamProps } from './types'

export const defaultTeamColumnVisibility: TeamColumnVisibility = {
  location: false,
  priority: false,
}

const defaultPageSizeOptions = [10, 20, 50]

/**
 * A member table on the collection Data Table (a semantic `<table>`):
 * avatar with presence, role, team, rating, last seen,
 * activity and join date, with a toolbar that holds the heading and one
 * settings menu (sort, displayed columns, row height, filters and save) and a
 * footer with the page size. Reach for it on a team or people screen where each
 * person has a few measurable properties.
 *
 * It is a section, not a page: it renders no `main` landmark. The heading is
 * the toolbar's: the `left` slot of one `CollectionToolbar` carries
 * `labels.title` as the only `h2` and `labels.summary` (the member count after
 * the filters) as its description, and the `right` slot the `ViewSettings`,
 * whose sections are `DataGridSortSubmenu`, `DataTableColumnsSubmenu` and
 * `DataGridDensitySubmenu` and two `FilterRadioSubmenu`s.
 */
export function Team({
  className,
  columnVisibility,
  currency,
  density = 'medium',
  error,
  labels: labelsProp,
  locale = defaultTableLocale,
  members,
  onColumnVisibilityChange,
  onDensityChange,
  onRetry,
  onSave,
  onShowPausedChange,
  onSortChange,
  pageSize = 10,
  pageSizeOptions = defaultPageSizeOptions,
  pending,
  showPaused = false,
  sort,
}: Readonly<TeamProps>) {
  const labels = useMemo(() => resolveTeamLabels(labelsProp), [labelsProp])
  const formatter = useMemo(
    () => createTableFormatter({ currency, locale }),
    [currency, locale],
  )
  const columns = useMemo(
    () => createTeamColumns({ formatter, labels, locale }),
    [formatter, labels, locale],
  )

  const controlledSorting = useMemo(
    () => (sort === undefined ? undefined : sortingFromSort(sort)),
    [sort],
  )
  const { table } = useDataTable<TeamMember>({
    columns,
    data: members,
    density,
    onDensityChange,
    enablePagination: true,
    enableSorting: true,
    getRowId: (member) => member.id,
    pageSize,
    sorting: controlledSorting,
    onSortingChange: onSortChange
      ? (sorting) => onSortChange(sortFromSorting(sorting))
      : undefined,
    columnVisibility: columnVisibility,
    onColumnVisibilityChange: onColumnVisibilityChange
      ? (visibility) =>
          onColumnVisibilityChange(visibilityFromState(visibility))
      : undefined,
    tableOptions: {
      initialState: {
        columnVisibility: columnVisibility ?? defaultTeamColumnVisibility,
      },
    },
  })

  const loadState = tableLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <TeamSkeleton label={labels.loading} />,
  })

  return (
    <TableFrame
      className={className}
      data-block="team"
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
          <TeamToolbar
            description={labels.summary(table.getRowCount())}
            labels={labels}
            onSave={onSave}
            onShowPausedChange={onShowPausedChange}
            showPaused={showPaused}
            table={table}
          />
        )
      }
    >
      {loadState ?? (
        <>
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
        </>
      )}
    </TableFrame>
  )
}
