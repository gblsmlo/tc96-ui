import { flexRender, type RowData } from '@tanstack/react-table'
import { useVocabulary } from '@tc96/primitives/lib/locale'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import { cn } from '@tc96/utils'
import { Suspense } from 'react'
import type { CalendarViewProps } from '../../calendar-view/composition/calendar-view/calendar-view'
import type { DataTableProps } from '../../data-table/data-table'
import {
  DataTableColGroup,
  FIXED_TABLE_CLASS,
  tableMinWidthOf,
} from '../../data-table/data-table-col-group'
import type { DataTableTable } from '../../data-table/data-table-features'
import { DataTableSkeletonRows } from '../../data-table/data-table-skeleton-rows'
import type { UseDataTableOptions } from '../../data-table/use-data-table'
import { GalleryRowSkeleton } from '../../gallery/components/gallery-row-skeleton'
import { galleryGridClassName } from '../../gallery/components/gallery-grid-class-name'
import { GalleryScrollArea } from '../../gallery/components/gallery-scroll-area'
import type { GalleryViewProps } from '../../gallery/components/gallery-view'
import {
  KanbanColumnFrame,
  KanbanColumnSettingsButton,
  KanbanColumnSkeletonCards,
} from '../../kanban/components/kanban-column-frame'
import { KanbanColumnSelector } from '../../kanban/components/kanban-column-selector'
import type { KanbanColumnSettingsProps } from '../../kanban/components/kanban-column-settings'
import type { KanbanViewProps } from '../../kanban/composition/kanban-view/kanban-view'
import {
  createColumnOptions,
  DEFAULT_KANBAN_LOADING_COUNT,
  KANBAN_BOARD_CLASS,
  KANBAN_BOARD_SCROLL_AREA_CLASS,
  KANBAN_MOBILE_PANEL_CLASS,
  KANBAN_STACK_CLASS,
  KANBAN_VIEW_CLASS,
} from '../../kanban/lib/board-layout'
import type { KanbanColumnData } from '../../kanban/types'
import { projectCollection } from '../../layout-shared/lib/project-collection'
import {
  DEFAULT_LOADING_ROWS,
  skeletonKeys,
} from '../../layout-shared/lib/skeleton-keys'
import { DataListRowSkeleton } from '../../data-list/components/data-list-row-skeleton'
import type { DataListProps } from '../../data-list/components/data-list'
import { DataListColumnsHeader } from '../../data-list/components/data-list-header'
import { useCollectionLoadingLabel } from '../store/collection-loading-label'
import { useCollectionPreferences } from '../store/collection-provider'
import type {
  CollectionGroup,
  CollectionGroupingId,
  CollectionRecords,
} from '../types/collection'
import {
  createKanbanColumns,
  type KanbanColumnStateGetter,
} from './kanban-columns'
import type { FallbackDataGridProps } from './collection-data-grid-fallback'
import { lazyLayout } from './lazy-layout'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultCollectionLayoutTexts } from '../../layout-shared/lib/texts'

const DataGridFallback = lazyLayout(() =>
  import('./collection-data-grid-fallback').then(
    (module) => module.DataGridFallback,
  ),
)

const PLACEHOLDER_KANBAN_COLUMNS = 3

const TIME_GRID_HEIGHT_CLASS = 'h-308'
const MONTH_GRID_HEIGHT_CLASS = 'h-152'

const labelProp = (label: string | undefined) => (label ? { label } : {})

const ignore = () => undefined

const renderDisabledSettings = ({ label }: KanbanColumnSettingsProps) => (
  <KanbanColumnSettingsButton disabled label={label} />
)

type FallbackKanbanProps<TRecord> = Pick<
  KanbanViewProps<TRecord>,
  | 'collapsedGroupIds'
  | 'defaultCollapsedGroupIds'
  | 'getGroupActions'
  | 'loadingAnatomy'
  | 'loadingCount'
  | 'loadingLabel'
  | 'mobileColumnHint'
  | 'mobileColumnLabel'
  | 'onCollapsedGroupIdsChange'
  | 'renderGroupTitle'
  | 'renderHeaderActions'
> & { getColumnState?: KanbanColumnStateGetter<TRecord> }

type FallbackListProps<TRecord> = Pick<
  DataListProps<TRecord>,
  | 'columns'
  | 'getSubRecords'
  | 'header'
  | 'loadingAnatomy'
  | 'loadingCount'
  | 'loadingLabel'
  | 'selection'
>

interface TableSource<TRecord extends RowData> {
  readonly engine?: UseDataTableOptions<TRecord>
  readonly table?: DataTableTable<TRecord>
}

interface CollectionLayoutFallbackProps<TRecord extends RowData> {
  calendar?: Pick<CalendarViewProps<TRecord>, 'loadingLabel' | 'mode'>
  collection?: CollectionRecords<TRecord>
  datagrid?: FallbackDataGridProps<TRecord>
  datatable?: Pick<
    DataTableProps<TRecord>,
    'loadingAnatomy' | 'loadingCount' | 'loadingLabel'
  > &
    TableSource<TRecord>
  gallery?: Pick<
    GalleryViewProps<TRecord>,
    'columns' | 'loadingAnatomy' | 'loadingCount' | 'loadingLabel'
  >
  groups?: readonly CollectionGroup<TRecord>[]
  kanban?: FallbackKanbanProps<TRecord>
  list?: FallbackListProps<TRecord>
}

/** The skeleton of the active layout, shown while its code loads. The one of the data grid is heavier than the others, so it loads on demand too: until then the grid shows the table of its columns. The calendar has none here: its loading state is the one of `CalendarView`, and until that arrives the area is empty and busy. */
export function CollectionLayoutFallback<TRecord extends RowData>({
  calendar,
  collection,
  datagrid,
  datatable,
  gallery,
  groups,
  kanban,
  list,
}: CollectionLayoutFallbackProps<TRecord>) {
  const { preferences } = useCollectionPreferences()
  const layout = preferences.layout
  const definitionLabel = useCollectionLoadingLabel()
  const { viewStatus: viewStatusLabels } = useVocabulary()
  const texts = usePatternTexts('layouts', defaultCollectionLayoutTexts)

  if (layout === 'datagrid' || layout === 'datatable') {
    const drawn = layout === 'datagrid' ? datagrid : datatable
    const label =
      drawn?.loadingLabel ?? definitionLabel ?? viewStatusLabels.loadingRow
    const tableFallback = (
      <DataTableFallback
        anatomy={datatable?.loadingAnatomy}
        label={label}
        layout={layout}
        rowCount={drawn?.loadingCount}
        source={drawn as TableSource<TRecord> | undefined}
      />
    )
    return layout === 'datatable' ? (
      tableFallback
    ) : (
      <Suspense fallback={tableFallback}>
        <DataGridFallback datagrid={datagrid} label={label} />
      </Suspense>
    )
  }

  if (layout === 'gallery') {
    return (
      <GalleryScrollArea>
        <div
          className={galleryGridClassName[gallery?.columns ?? 3]}
          data-columns={gallery?.columns ?? 3}
          data-layout={layout}
          data-slot="collection-layout-fallback"
        >
          {skeletonKeys('fallback', gallery?.loadingCount ?? 4).map((key) => (
            <GalleryRowSkeleton
              key={key}
              {...gallery?.loadingAnatomy}
              {...labelProp(gallery?.loadingLabel ?? definitionLabel)}
            />
          ))}
        </div>
      </GalleryScrollArea>
    )
  }

  if (layout === 'kanban') {
    return (
      <KanbanFallback
        columns={fallbackKanbanColumns(
          collection,
          groups,
          preferences.groupBy,
          kanban?.getColumnState,
          texts.noValue,
        )}
        kanban={kanban}
        label={kanban?.loadingLabel ?? definitionLabel}
      />
    )
  }

  if (layout === 'calendar') {
    return (
      <div
        className="h-full min-h-0 min-w-0 overflow-hidden"
        data-layout={layout}
        data-slot="collection-layout-fallback"
      >
        <output
          aria-busy="true"
          aria-label={
            calendar?.loadingLabel ??
            definitionLabel ??
            viewStatusLabels.loadingAppointment
          }
          className={cn(
            'block',
            calendar?.mode === 'month'
              ? MONTH_GRID_HEIGHT_CLASS
              : TIME_GRID_HEIGHT_CLASS,
          )}
        />
      </div>
    )
  }

  return (
    <ListFallback label={list?.loadingLabel ?? definitionLabel} list={list} />
  )
}

const DEFAULT_COLUMN_SIZE = 150

/** The header and the columns of the loading table: from the instance or, before the engine is here, from the columns it will be built from. */
function tableSkeletonOf<TRecord extends RowData>(
  source: TableSource<TRecord> | undefined,
) {
  const { engine, table } = source ?? {}
  if (table)
    return {
      columns: table.getVisibleLeafColumns(),
      headerRows: table.getHeaderGroups().map(({ headers }) =>
        headers.map((header) => ({
          content: header.isPlaceholder
            ? null
            : flexRender(header.column.columnDef.header, header.getContext()),
          id: header.id,
        })),
      ),
      resizedColumnIds: Object.keys(table.store.state.columnSizing),
    }

  const columns = (engine?.columns ?? [])
    .filter(({ id = '' }) => engine?.columnVisibility?.[id] !== false)
    .map((columnDef) => ({
      columnDef,
      getSize: () => columnDef.size ?? DEFAULT_COLUMN_SIZE,
      id: columnDef.id ?? '',
    }))
  return {
    columns,
    headerRows:
      columns.length === 0
        ? []
        : [
            columns.map(({ columnDef, id }) => ({
              content: flexRender(
                columnDef.header,
                headerContextOf(id, engine?.sorting ?? []) as never,
              ),
              id,
            })),
          ],
    resizedColumnIds: [],
  }
}

/** What the headers of `createCollectionColumns` read, for a table with no row selected. */
const headerContextOf = (
  id: string,
  sorting: readonly { readonly desc: boolean; readonly id: string }[],
) => {
  const sort = sorting.find((one) => one.id === id)
  return {
    column: {
      getIsSorted: () => (sort ? (sort.desc ? 'desc' : 'asc') : false),
      id,
    },
    table: {
      getIsAllPageRowsSelected: () => false,
      getIsSomePageRowsSelected: () => false,
      toggleAllPageRowsSelected: ignore,
    },
  }
}

function DataTableFallback<TRecord extends RowData>({
  anatomy = {},
  label,
  layout,
  rowCount = DEFAULT_LOADING_ROWS,
  source,
}: Readonly<{
  anatomy: DataTableProps<TRecord>['loadingAnatomy'] | undefined
  label: string
  layout: 'datagrid' | 'datatable'
  rowCount: number | undefined
  source: TableSource<TRecord> | undefined
}>) {
  const { columns, headerRows, resizedColumnIds } = tableSkeletonOf(source)
  return (
    <div
      className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-md border bg-background"
      data-layout={layout}
      data-slot="collection-layout-fallback"
    >
      <ScrollArea
        className="relative flex size-auto min-h-0 flex-1 flex-col"
        clampContentMinWidth={false}
        viewportProps={{ className: 'h-auto min-h-0 flex-1' }}
      >
        <Table
          aria-busy="true"
          className={FIXED_TABLE_CLASS}
          render={<div className="overflow-x-visible!" />}
          style={{ minWidth: tableMinWidthOf(columns, resizedColumnIds) }}
        >
          <DataTableColGroup
            columns={columns}
            resizedColumnIds={resizedColumnIds}
          />
          <TableHeader>
            {headerRows.map((headers) => (
              <TableRow
                className="bg-transparent!"
                key={headers.map(({ id }) => id).join(' ')}
              >
                {headers.map(({ content, id }) => (
                  <TableHead key={id}>{content}</TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            <DataTableSkeletonRows
              anatomy={anatomy}
              columns={columns}
              label={label}
              rowCount={rowCount}
              scope="fallback"
            />
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  )
}

function ListFallback<TRecord>({
  label,
  list,
}: Readonly<{
  label: string | undefined
  list: FallbackListProps<TRecord> | undefined
}>) {
  return (
    <div
      className="min-w-0 flex-1 rounded-md border bg-background"
      data-layout="list"
      data-slot="collection-layout-fallback"
    >
      {list?.header ? (
        <div className="border-b">{list.header}</div>
      ) : list?.columns?.length ? (
        <div className="border-b">
          <DataListColumnsHeader
            columns={list.columns}
            expandInset={list.getSubRecords !== undefined}
            selection={list.selection}
          />
        </div>
      ) : null}
      <div className="flex flex-col gap-1 p-1">
        <div className="flex flex-col gap-0.5">
          {skeletonKeys(
            'fallback',
            list?.loadingCount ?? DEFAULT_LOADING_ROWS,
          ).map((key) => (
            <DataListRowSkeleton
              key={key}
              {...list?.loadingAnatomy}
              {...labelProp(label)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function fallbackKanbanColumns<TRecord>(
  collection: CollectionRecords<TRecord> | undefined,
  groups: readonly CollectionGroup<TRecord>[] | undefined,
  groupBy: CollectionGroupingId | null,
  getColumnState: KanbanColumnStateGetter<TRecord> | undefined,
  noValueLabel: string,
): KanbanColumnData<TRecord>[] {
  if (groups) return createKanbanColumns(groups, getColumnState)
  if (collection?.groupings.some(({ id }) => id === groupBy))
    return createKanbanColumns(
      projectCollection(collection, groupBy, noValueLabel),
      getColumnState,
    )

  return skeletonKeys('fallback-column', PLACEHOLDER_KANBAN_COLUMNS).map(
    (id) => ({ cards: [], count: 0, id, title: '' }),
  )
}

function KanbanFallback<TRecord>({
  columns,
  kanban,
  label,
}: Readonly<{
  columns: KanbanColumnData<TRecord>[]
  kanban: FallbackKanbanProps<TRecord> | undefined
  label: string | undefined
}>) {
  const shownColumns = columns.filter((column) => !column.hidden)
  const collapsedIds =
    kanban?.collapsedGroupIds ?? kanban?.defaultCollapsedGroupIds ?? []
  const firstColumn = shownColumns[0]
  const renderColumn = (column: KanbanColumnData<TRecord>) => {
    const actions = kanban?.getGroupActions?.(column)

    return (
      <KanbanColumnFrame
        column={
          collapsedIds.includes(column.id)
            ? { ...column, collapsed: true }
            : column
        }
        key={column.id}
        loading
        renderSettings={renderDisabledSettings}
        {...(actions ? { actions } : {})}
        {...(kanban?.onCollapsedGroupIdsChange
          ? { onCollapsedChange: ignore }
          : {})}
        {...(kanban?.renderGroupTitle
          ? { renderGroupTitle: kanban.renderGroupTitle }
          : {})}
        {...(kanban?.renderHeaderActions
          ? { renderHeaderActions: kanban.renderHeaderActions }
          : {})}
      >
        <KanbanColumnSkeletonCards
          columnId={column.id}
          count={kanban?.loadingCount ?? DEFAULT_KANBAN_LOADING_COUNT}
          {...(kanban?.loadingAnatomy
            ? { anatomy: kanban.loadingAnatomy }
            : {})}
          {...labelProp(label)}
        />
      </KanbanColumnFrame>
    )
  }

  return (
    <div
      aria-busy="true"
      className={KANBAN_VIEW_CLASS}
      data-layout="kanban"
      data-slot="collection-layout-fallback"
    >
      <div className={KANBAN_STACK_CLASS}>
        <KanbanColumnSelector
          columns={createColumnOptions(shownColumns)}
          onValueChange={ignore}
          value={firstColumn?.id ?? ''}
          {...(kanban?.mobileColumnHint
            ? { hint: kanban.mobileColumnHint }
            : {})}
          {...(kanban?.mobileColumnLabel
            ? { label: kanban.mobileColumnLabel }
            : {})}
        />
        <div className={KANBAN_MOBILE_PANEL_CLASS}>
          {firstColumn ? renderColumn(firstColumn) : null}
        </div>
        <ScrollArea
          className={KANBAN_BOARD_SCROLL_AREA_CLASS}
          fill
          scrollFade
          scrollbarGutter
        >
          <div className={KANBAN_BOARD_CLASS}>
            {shownColumns.map(renderColumn)}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
