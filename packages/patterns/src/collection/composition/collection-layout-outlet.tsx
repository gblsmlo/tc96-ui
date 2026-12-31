import type { RowData } from '@tanstack/react-table'
import { useVocabulary } from '@tc96/primitives/lib/locale'
import {
  type ReactNode,
  Suspense,
  useCallback,
  useDeferredValue,
  useMemo,
} from 'react'
import type { CalendarViewProps } from '../../calendar-view/composition/calendar-view/calendar-view'
import type { DataGridProps } from '../../data-grid/components/data-grid'
import type { DataTableProps } from '../../data-table/data-table'
import type { GalleryViewProps } from '../../gallery/components/gallery-view'
import type { KanbanViewProps } from '../../kanban/composition/kanban-view/kanban-view'
import type { KanbanCardMove, KanbanColumnData } from '../../kanban/types'
import { projectCollection } from '../../layout-shared/lib/project-collection'
import type { CollectionViewStatusProps } from '../../layout-shared/types/view-status'
import type { DataListProps } from '../../data-list/components/data-list'
import { useCollectionLoadingLabel } from '../store/collection-loading-label'
import { useCollectionPreferences } from '../store/collection-provider'
import type {
  CollectionGroup,
  CollectionRecordChange,
  CollectionRecords,
} from '../types/collection'
import type { CollectionDataGridProps } from './collection-data-grid'
import type { CollectionDataTableProps } from './collection-data-table'
import { CollectionLayoutFallback } from './collection-layout-fallback'
import {
  CollectionLayoutPendingMarker,
  CollectionLayoutReloading,
  isCollectionReloading,
  useReportCollectionLoading,
} from './collection-layout-reloading'
import { createKanbanColumns } from './kanban-columns'
import { lazyLayout } from './lazy-layout'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultCollectionLayoutTexts } from '../../layout-shared/lib/texts'

const CalendarView = lazyLayout(() =>
  import('../../calendar-view/composition/calendar-view/calendar-view').then(
    (module) => module.CalendarView,
  ),
)
const DataGrid = lazyLayout(() =>
  import('../../data-grid/components/data-grid').then(
    (module) => module.DataGrid,
  ),
)
const DataTable = lazyLayout(() =>
  import('../../data-table/data-table').then((module) => module.DataTable),
)
const GalleryView = lazyLayout(() =>
  import('../../gallery/components/gallery-view').then(
    (module) => module.GalleryView,
  ),
)
const KanbanView = lazyLayout(() =>
  import('../../kanban/composition/kanban-view/kanban-view').then(
    (module) => module.KanbanView,
  ),
)
const DataList = lazyLayout(() =>
  import('../../data-list/components/data-list').then(
    (module) => module.DataList,
  ),
)

const CollectionDataGrid = lazyLayout(() =>
  import('./collection-data-grid').then((module) => module.CollectionDataGrid),
)
const CollectionDataTable = lazyLayout(() =>
  import('./collection-data-table').then(
    (module) => module.CollectionDataTable,
  ),
)

export type CollectionCalendarViewProps<TRecord> = Omit<
  CalendarViewProps<TRecord>,
  'collection'
>

export type CollectionDataGridViewProps<TRecord extends RowData> =
  DataGridProps<TRecord>

export type CollectionDataTableViewProps<TRecord extends RowData> =
  DataTableProps<TRecord>

export type CollectionGalleryViewProps<TRecord> = Omit<
  GalleryViewProps<TRecord>,
  'collection' | 'renderRecord'
>

export interface CollectionKanbanCardMove<
  TRecord,
> extends KanbanCardMove<TRecord> {
  sourceGroup: CollectionGroup<TRecord>
  targetGroup: CollectionGroup<TRecord>
}

export type CollectionKanbanColumnState = Pick<KanbanColumnData, 'color'>

export interface CollectionKanbanViewProps<TRecord> extends Omit<
  KanbanViewProps<TRecord>,
  'columns' | 'getKey' | 'onRecordMove' | 'renderRecord'
> {
  getColumnState?: (
    group: CollectionGroup<TRecord>,
  ) => CollectionKanbanColumnState | undefined
  onRecordMove?: (
    move: CollectionKanbanCardMove<TRecord>,
  ) => boolean | Promise<boolean>
}

export type CollectionDataListViewProps<TRecord> = Omit<
  DataListProps<TRecord>,
  'collection' | 'grouping' | 'renderRecord'
>

export interface CollectionLayoutOutletProps<
  TRecord extends RowData,
> extends Pick<CollectionViewStatusProps<never>, 'emptyMessage' | 'loading'> {
  /** The prepared records and groupings the active layout renders. */
  collection: CollectionRecords<TRecord>
  /** Groups already projected by the consumer; when omitted they come from the active grouping. */
  groups?: readonly CollectionGroup<TRecord>[]
  /** Obrigatória quando o layout é `calendar`: agenda, modo e fuso são do consumer. */
  calendar?: CollectionCalendarViewProps<TRecord>
  /** Props of the data grid layout, with its table instance or, to download the engine with the layout, what builds it. */
  datagrid?:
    CollectionDataGridProps<TRecord> | CollectionDataGridViewProps<TRecord>
  /** Props of the data table layout, with its table instance or, to download the engine with the layout, what builds it. */
  datatable?:
    CollectionDataTableProps<TRecord> | CollectionDataTableViewProps<TRecord>
  /** Replaces the default skeleton of the active layout, shown while its code loads. */
  fallback?: ReactNode
  /** Props of the gallery layout. */
  gallery?: CollectionGalleryViewProps<TRecord>
  /** Props of the kanban layout, such as column state and the card move handler. */
  kanban?: CollectionKanbanViewProps<TRecord>
  /** Props of the list layout. */
  list?: CollectionDataListViewProps<TRecord>
  /** Called when a layout edits or moves a record. Return `false` to refuse the change. */
  onRecordChange?: (
    change: CollectionRecordChange<TRecord>,
  ) => boolean | Promise<boolean>
  /** Renders one record in the gallery layout. */
  renderGalleryRecord?: (record: TRecord) => ReactNode
  /** Renders one pinned record of the gallery, as a compact row of the list above the cards; without it a pinned record is a card. */
  renderPinnedRecord?: (record: TRecord) => ReactNode
  /** Renders one card in the kanban layout. */
  renderKanbanRecord?: (record: TRecord) => ReactNode
  /** Renders one row in the list layout. */
  renderListRecord?: (record: TRecord) => ReactNode
}

/** Mounts the layout the user picked in the collection preferences. Each layout loads on demand and receives only its own props. */
export function CollectionLayoutOutlet<TRecord extends RowData>({
  fallback,
  ...props
}: CollectionLayoutOutletProps<TRecord>) {
  const { preferences } = useCollectionPreferences()
  const layout = preferences.layout
  // The calendar has its own loading state and must stay navigable.
  const reloading =
    layout !== 'calendar' &&
    isCollectionReloading(props.loading, props.collection.records.length)
  const loading = Boolean(props.loading)
  const definitionLabel = useCollectionLoadingLabel()
  const { viewStatus: viewStatusLabels } = useVocabulary()
  const label =
    {
      datagrid: props.datagrid,
      datatable: props.datatable,
      gallery: props.gallery,
      kanban: props.kanban,
      list: props.list,
    }[layout as 'list']?.loadingLabel ??
    definitionLabel ??
    viewStatusLabels.loadingRow

  useReportCollectionLoading(loading)

  return (
    <CollectionLayoutReloading label={label} reloading={reloading}>
      <Suspense
        fallback={
          <>
            <CollectionLayoutPendingMarker />
            {fallback ?? (
              <CollectionLayoutFallback
                calendar={props.calendar}
                collection={props.collection}
                datagrid={props.datagrid}
                datatable={props.datatable}
                gallery={props.gallery}
                groups={props.groups}
                kanban={props.kanban}
                list={props.list}
              />
            )}
          </>
        }
      >
        <CollectionLayout {...props} loading={loading && !reloading} />
      </Suspense>
    </CollectionLayoutReloading>
  )
}

function CollectionLayout<TRecord extends RowData>({
  collection,
  groups,
  calendar,
  datagrid,
  datatable,
  gallery,
  kanban,
  emptyMessage,
  list,
  loading,
  onRecordChange,
  renderGalleryRecord,
  renderKanbanRecord,
  renderListRecord,
  renderPinnedRecord,
}: Omit<CollectionLayoutOutletProps<TRecord>, 'fallback'>) {
  const { preferences: currentPreferences } = useCollectionPreferences()
  const definitionLabel = useCollectionLoadingLabel()
  const texts = usePatternTexts('layouts', defaultCollectionLayoutTexts)
  const labelProp = (own: string | undefined) => {
    const loadingLabel = own ?? definitionLabel
    return loadingLabel ? { loadingLabel } : {}
  }
  // Deferred so a layout switch keeps the current layout on screen while the next one loads.
  const preferences = useDeferredValue(currentPreferences)
  const canRenderKanban = Boolean(renderKanbanRecord)
  const kanbanGroups = useMemo(
    () =>
      preferences.layout === 'kanban' && canRenderKanban
        ? (groups ??
          projectCollection(collection, preferences.groupBy, texts.noValue))
        : [],
    [
      canRenderKanban,
      collection,
      groups,
      preferences.groupBy,
      preferences.layout,
      texts.noValue,
    ],
  )
  const {
    getColumnState,
    onRecordMove: onCollectionRecordMove,
    ...kanbanProps
  } = kanban ?? {}
  const columns = useMemo(
    () => createKanbanColumns(kanbanGroups, getColumnState),
    [getColumnState, kanbanGroups],
  )
  const canWriteGroup = Boolean(
    onRecordChange &&
    collection.groupings.find(({ id }) => id === preferences.groupBy)
      ?.setGroupId,
  )
  const onRecordMove = useCallback(
    (move: KanbanCardMove<TRecord>) => {
      const sourceGroup = kanbanGroups.find(
        (group) => group.id === move.sourceColumnId,
      )
      const targetGroup = kanbanGroups.find(
        (group) => group.id === move.targetColumnId,
      )

      if (!sourceGroup || !targetGroup) return false
      if (onCollectionRecordMove)
        return onCollectionRecordMove({ ...move, sourceGroup, targetGroup })

      const setGroupId = collection.groupings.find(
        ({ id }) => id === targetGroup.grouping,
      )?.setGroupId

      if (!onRecordChange || !setGroupId || sourceGroup.id === targetGroup.id)
        return false

      return onRecordChange({
        grouping: targetGroup.grouping,
        record: setGroupId(move.card, targetGroup.value),
        previousRecord: move.card,
        reason: 'grouping',
      })
    },
    [
      collection.groupings,
      kanbanGroups,
      onCollectionRecordMove,
      onRecordChange,
    ],
  )

  if (preferences.layout === 'datagrid') {
    if (!datagrid) {
      throw new Error(
        'CollectionLayoutOutlet: o layout "datagrid" exige a prop `datagrid`.',
      )
    }

    const shared = {
      emptyMessage: datagrid.emptyMessage ?? emptyMessage,
      ...labelProp(datagrid.loadingLabel),
      loading: datagrid.loading ?? loading,
    }
    return 'engine' in datagrid ? (
      <CollectionDataGrid {...datagrid} {...shared} />
    ) : (
      <DataGrid {...datagrid} {...shared} />
    )
  }

  if (preferences.layout === 'datatable') {
    if (!datatable) {
      throw new Error(
        'CollectionLayoutOutlet: o layout "datatable" exige a prop `datatable`.',
      )
    }

    const shared = {
      emptyMessage: datatable.emptyMessage ?? emptyMessage,
      ...labelProp(datatable.loadingLabel),
      loading: datatable.loading ?? loading,
    }
    return 'engine' in datatable ? (
      <CollectionDataTable {...datatable} {...shared} />
    ) : (
      <DataTable {...datatable} {...shared} />
    )
  }

  if (preferences.layout === 'calendar') {
    if (!calendar) {
      throw new Error(
        'CollectionLayoutOutlet: o layout "calendar" exige a prop `calendar`.',
      )
    }

    return (
      <CalendarView
        collection={collection}
        {...calendar}
        {...labelProp(calendar.loadingLabel)}
        loading={calendar.loading ?? loading}
      />
    )
  }

  if (preferences.layout === 'gallery') {
    if (!renderGalleryRecord) {
      throw new Error(
        'CollectionLayoutOutlet: o layout "gallery" exige a prop `renderGalleryRecord`.',
      )
    }

    return (
      <GalleryView
        collection={collection}
        renderRecord={renderGalleryRecord}
        renderPinnedRecord={renderPinnedRecord}
        {...gallery}
        emptyMessage={gallery?.emptyMessage ?? emptyMessage}
        {...labelProp(gallery?.loadingLabel)}
        loading={gallery?.loading ?? loading}
      />
    )
  }

  if (preferences.layout === 'list') {
    if (!renderListRecord) {
      throw new Error(
        'CollectionLayoutOutlet: o layout "list" exige a prop `renderListRecord`.',
      )
    }

    return (
      <DataList
        collection={collection}
        grouping={preferences.groupBy}
        renderRecord={renderListRecord}
        {...list}
        groups={groups ?? list?.groups}
        emptyMessage={list?.emptyMessage ?? emptyMessage}
        {...labelProp(list?.loadingLabel)}
        loading={list?.loading ?? loading}
      />
    )
  }

  if (!renderKanbanRecord) {
    throw new Error(
      'CollectionLayoutOutlet: o layout "kanban" exige a prop `renderKanbanRecord`.',
    )
  }

  return (
    <KanbanView
      columns={columns}
      getRecordLabel={collection.getLabel}
      getKey={collection.getKey}
      renderRecord={renderKanbanRecord}
      {...kanbanProps}
      {...labelProp(kanbanProps.loadingLabel)}
      loading={kanbanProps.loading ?? loading}
      {...(onCollectionRecordMove || canWriteGroup ? { onRecordMove } : {})}
    />
  )
}
