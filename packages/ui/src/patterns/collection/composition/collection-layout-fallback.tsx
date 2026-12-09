import { flexRender, type RowData } from '@tanstack/react-table'
import { viewStatusLabels } from '@tc96/ui/lib/vocabulary'
import { Skeleton } from '@tc96/ui/skeleton'
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/ui/table'
import type { DataGridProps } from '../../data-grid/components/data-grid'
import type { DataTableProps } from '../../data-table/data-table'
import type { DataTableTable } from '../../data-table/data-table-features'
import { DataTableSkeletonRows } from '../../data-table/data-table-skeleton-rows'
import { GalleryRowSkeleton } from '../../gallery/components/gallery-row-skeleton'
import type { GalleryViewProps } from '../../gallery/components/gallery-view'
import { KanbanCardSkeleton } from '../../kanban/components/kanban-card-skeleton'
import type { KanbanViewProps } from '../../kanban/composition/kanban-view/kanban-view'
import { ListRowSkeleton } from '../../list-view/components/list-row-skeleton'
import type { ListViewProps } from '../../list-view/components/list-view'
import { DEFAULT_LOADING_ROWS, skeletonKeys } from '../shared/lib/skeleton-keys'
import { useCollectionLoadingLabel } from '../store/collection-loading-label'
import { useCollectionPreferences } from '../store/collection-provider'

const KANBAN_COLUMNS = 3

const labelProp = (label: string | undefined) => (label ? { label } : {})

interface CollectionLayoutFallbackProps<TRecord extends RowData> {
  datagrid?: Pick<
    DataGridProps<TRecord>,
    'loadingCount' | 'loadingLabel' | 'table'
  >
  datatable?: Pick<
    DataTableProps<TRecord>,
    'loadingAnatomy' | 'loadingCount' | 'loadingLabel' | 'table'
  >
  gallery?: Pick<
    GalleryViewProps<TRecord>,
    'loadingAnatomy' | 'loadingCount' | 'loadingLabel'
  >
  kanban?: Pick<
    KanbanViewProps<TRecord>,
    'loadingAnatomy' | 'loadingCount' | 'loadingLabel'
  >
  list?: Pick<
    ListViewProps<TRecord>,
    'header' | 'loadingAnatomy' | 'loadingCount' | 'loadingLabel'
  >
}

export function CollectionLayoutFallback<TRecord extends RowData>({
  datagrid,
  datatable,
  gallery,
  kanban,
  list,
}: CollectionLayoutFallbackProps<TRecord>) {
  const { preferences } = useCollectionPreferences()
  const layout = preferences.layout
  const definitionLabel = useCollectionLoadingLabel()

  if (layout === 'datatable' || layout === 'datagrid') {
    const props = layout === 'datatable' ? datatable : datagrid
    const table = props?.table as DataTableTable<TRecord> | undefined
    const headerGroups = table?.getHeaderGroups() ?? []
    const columnCount = table?.getVisibleLeafColumns().length || 1
    const loadingLabel =
      props?.loadingLabel ?? definitionLabel ?? viewStatusLabels.loadingRow
    return (
      <div
        className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-md border bg-background"
        data-layout={layout}
        data-slot="collection-layout-fallback"
      >
        <Table aria-busy="true">
          <TableHeader>
            {headerGroups.map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            <DataTableSkeletonRows
              anatomy={
                layout === 'datatable' ? (datatable?.loadingAnatomy ?? {}) : {}
              }
              columnCount={columnCount}
              label={loadingLabel}
              linesColumnIndex={0}
              rowCount={
                props?.loadingCount ??
                (layout === 'datatable' ? DEFAULT_LOADING_ROWS : 5)
              }
              scope="fallback"
            />
          </TableBody>
        </Table>
      </div>
    )
  }

  if (layout === 'gallery') {
    return (
      <div
        className="grid min-w-0 grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3"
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
    )
  }

  if (layout === 'kanban') {
    return (
      <div
        className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3"
        data-layout={layout}
        data-slot="collection-layout-fallback"
      >
        {skeletonKeys('fallback-column', KANBAN_COLUMNS).map((column) => (
          <div className="flex flex-col gap-2" key={column}>
            <Skeleton className="h-5 w-28" />
            {skeletonKeys(`${column}-card`, kanban?.loadingCount ?? 2).map(
              (key) => (
                <KanbanCardSkeleton
                  key={key}
                  {...kanban?.loadingAnatomy}
                  {...labelProp(kanban?.loadingLabel ?? definitionLabel)}
                />
              ),
            )}
          </div>
        ))}
      </div>
    )
  }

  if (layout === 'calendar') {
    return (
      <output
        aria-busy="true"
        aria-label={definitionLabel ?? viewStatusLabels.loadingAppointment}
        className="block min-h-96 flex-1 rounded-md border p-2"
        data-layout={layout}
        data-slot="collection-layout-fallback"
      >
        <Skeleton className="size-full min-h-80" />
      </output>
    )
  }

  return (
    <div
      className="min-w-0 flex-1 rounded-lg border border-border/80 bg-card/40"
      data-layout={layout}
      data-slot="collection-layout-fallback"
    >
      {list?.header ? <div className="border-b">{list.header}</div> : null}
      <div className="flex flex-col gap-1 p-1">
        <div className="flex flex-col gap-0.5">
          {skeletonKeys(
            'fallback',
            list?.loadingCount ?? DEFAULT_LOADING_ROWS,
          ).map((key) => (
            <ListRowSkeleton
              key={key}
              {...list?.loadingAnatomy}
              {...labelProp(list?.loadingLabel ?? definitionLabel)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
