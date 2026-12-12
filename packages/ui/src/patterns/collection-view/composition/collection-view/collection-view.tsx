'use client'

import type { ExpandedState } from '@tanstack/react-table'
import { defaultDateLocale, resolveTimeZone } from '@tc96/ui/helpers/date'
import { cn } from '@tc96/utils'
import {
  type ComponentType,
  type ReactNode,
  useDeferredValue,
  useMemo,
} from 'react'
import type { CalendarRecordRenderContext } from '../../../calendar/types'
import {
  CollectionFrame,
  CollectionFrameBody,
  CollectionFrameHeader,
} from '../../../collection/composition/collection-frame'
import {
  type CollectionCalendarViewProps,
  type CollectionKanbanCardMove,
  CollectionLayoutOutlet,
} from '../../../collection/composition/collection-layout-outlet'
import { CollectionProvider } from '../../../collection/store/collection-provider'
import type { CollectionRecords } from '../../../collection/types/collection'
import type { DataGridTable } from '../../../data-grid/lib/data-grid-features'
import type { DataTableRowDragAnnouncements } from '../../../data-table/data-table-types'
import { useDataTable } from '../../../data-table/use-data-table'
import type { KanbanColumnData } from '../../../kanban/types'
import {
  SelectionActions,
  type SelectionActionsProp,
} from '../../../layout-shared/components/selection-actions'
import { useLatestCallback } from '../../../layout-shared/hooks/use-latest-callback'
import {
  ListViewHeader,
  ListViewHeaderSelect,
} from '../../../list-view/components/list-view-header'
import {
  type CollectionViewRow,
  createCollectionViewColumns,
  recordField,
} from '../../components/collection-view-columns'
import { CollectionViewError } from '../../components/collection-view-error'
import { CollectionViewFooter } from '../../components/collection-view-footer'
import { CollectionViewRowMenu } from '../../components/collection-view-row-menu'
import { CollectionViewSelectionBar } from '../../components/collection-view-selection-bar'
import { CollectionViewToolbar } from '../../components/collection-view-toolbar'
import { useCollectionViewState } from '../../hooks/use-collection-view-state'
import { collectionViewGroupings } from '../../lib/collection-view-groupings'
import { collectionViewGroupLabels } from '../../lib/group-labels'
import { headerSortChange } from '../../lib/header-sort'
import { isAllowedBy } from '../../lib/is-allowed-by'
import { kanbanGroupBy } from '../../lib/kanban-group-by'
import { resolveCollectionViewColumns } from '../../lib/resolve-collection-view-columns'
import { resolveCollectionViewSettings } from '../../lib/resolve-collection-view-settings'
import {
  formatCollectionViewText,
  resolveCollectionViewTexts,
} from '../../lib/resolve-collection-view-texts'
import { resolveCollectionViewToolbar } from '../../lib/resolve-collection-view-toolbar'
import {
  type CollectionViewRowAction,
  collectionViewHasRowActions,
  resolveCollectionViewRowActions,
} from '../../lib/row-actions'
import type {
  CollectionViewInput,
  CollectionViewTexts,
} from '../../types/definition'
import type {
  CollectionViewCalendarRecordProps,
  CollectionViewCatalogsOf,
  CollectionViewCell,
  CollectionViewIcon,
  CollectionViewKanbanGroupProps,
  CollectionViewProps,
  CollectionViewRecordRenderer,
  CollectionViewRun,
  CollectionViewSlot,
  CollectionViewSlotProps,
  CollectionViewTableGroupProps,
} from '../../types/parts'
import type {
  CollectionViewAction,
  CollectionViewChangeOf,
  CollectionViewState,
} from '../../types/state'

interface LooseParts<D, TOptions> {
  cells: Readonly<Record<string, CollectionViewCell<D, TOptions> | undefined>>
  icons?: Readonly<Record<string, CollectionViewIcon | undefined>>
  options?: TOptions
  records?: {
    readonly calendar?: ComponentType<
      CollectionViewCalendarRecordProps<D, TOptions>
    >
    readonly gallery?: CollectionViewRecordRenderer<D, TOptions>
    readonly kanban?: CollectionViewRecordRenderer<D, TOptions>
    readonly list?: CollectionViewRecordRenderer<D, TOptions>
  }
  slots?: {
    readonly [S in CollectionViewSlot]?: ComponentType<
      CollectionViewSlotProps<D, TOptions>
    >
  } & {
    readonly kanbanGroup?: ComponentType<
      CollectionViewKanbanGroupProps<D, TOptions>
    >
    readonly tableGroup?: ComponentType<
      CollectionViewTableGroupProps<D, TOptions>
    >
  }
}

interface TableGroupCellContext<TRow> {
  readonly column: { readonly id: string }
  readonly group: string
  readonly rows: readonly { readonly original: TRow }[]
}

type AddedActionHandlers = Readonly<
  Record<string, ((run: CollectionViewRun) => void) | undefined>
>

const noIcons: Readonly<Record<string, CollectionViewIcon | undefined>> = {}

const tableOptions = {
  enableColumnPinning: false,
  enableHiding: false,
  manualSorting: true,
}

const recordTreeOptions = { ...tableOptions, enableSubRowSelection: false }

const selectableTreeOptions = {
  ...recordTreeOptions,
  enableRowSelection: (row: { readonly depth: number }) => row.depth === 0,
}

const noSubRows = () => undefined

function toggledId(
  before: readonly string[],
  next: readonly string[],
): { readonly added: boolean; readonly id: string } | undefined {
  const added = next.find((id) => !before.includes(id))
  const removed = before.find((id) => !next.includes(id))
  const id = added ?? removed
  return id === undefined ? undefined : { added: added !== undefined, id }
}

/** One collection screen from a definition and a parts map: the frame, the toolbar with the view switcher, the display menu and the create control, the layout in `state.layout`, the row menu, the selection bar, the pagination and the loading, empty and error states. It fetches, filters, sorts, paginates and persists nothing: each gesture reports one state change through `onStateChange` and at most one request through `onAction`. It draws the `datatable`, `datagrid`, `list`, `gallery`, `kanban` and `calendar` layouts, the two tables from `parts.cells` at `state.density` and the other four through `parts.records`, groups the list and the kanban by `state.groupBy`, and offers the declared ones as tabs of the display menu; a kanban drop reports one `move` action and a calendar drop one `reschedule` event, and neither moves the record itself. A cell edit reports one `edit` action; the draft and the error it leaves are fields of the records the consumer passes back. */
export function CollectionView<
  const D extends CollectionViewInput,
  TOptions = undefined,
>(props: CollectionViewProps<D, TOptions>): ReactNode {
  const {
    catalogs,
    className,
    counts,
    defaultState,
    definition,
    error = false,
    filtered = false,
    locale = defaultDateLocale,
    onAction,
    onStateChange,
    pageCount,
    pending = false,
    records,
    savedViewModified = false,
    savedViews,
    savedViewsPending = false,
    slots,
    state: controlledState,
    timeZone,
    total,
  } = props
  const {
    cells,
    icons: partIcons,
    options,
    records: recordParts,
    slots: partSlots,
  } = props.parts as unknown as LooseParts<D, TOptions>
  const {
    actions: handlers,
    calendar,
    pageSize,
  } = props as unknown as {
    actions?: AddedActionHandlers
    pageSize?: number
    calendar?: Omit<
      CollectionCalendarViewProps<CollectionViewRow<D>>,
      'renderRecord'
    >
  }

  const { apply, state } = useCollectionViewState<D>({
    defaultState,
    definition,
    onStateChange,
    state: controlledState,
  })
  const current = state as unknown as CollectionViewState
  const icons = partIcons ?? noIcons
  const catalogMap = useMemo(
    () => catalogs ?? ({} as CollectionViewCatalogsOf<D>),
    [catalogs],
  )

  const texts = useMemo(
    () => resolveCollectionViewTexts(definition, locale),
    [definition, locale],
  )
  const resolved: CollectionViewTexts = texts
  const descriptions = useMemo(
    () => resolveCollectionViewColumns(definition),
    [definition],
  )
  const toolbar = useMemo(
    () => resolveCollectionViewToolbar(definition, texts),
    [definition, texts],
  )
  const settings = useMemo(
    () => resolveCollectionViewSettings(definition, texts),
    [definition, texts],
  )

  const report = useLatestCallback((action: CollectionViewAction<D>) =>
    onAction?.(action),
  )

  const keyField = definition.record.key
  const labelField = definition.record.label
  const rows = useMemo(() => [...records] as CollectionViewRow<D>[], [records])

  const runRowAction = useLatestCallback(
    (action: CollectionViewRowAction<D>, id: string, choice?: string) => {
      if (action.added) {
        handlers?.[String(action.id)]?.(
          choice === undefined ? { ids: [id] } : { choice, ids: [id] },
        )
        return
      }
      report({
        action: action.id,
        ...(choice === undefined ? {} : { choice }),
        ids: [id],
        type: 'run',
      } as unknown as CollectionViewAction<D>)
    },
  )
  const rowMenuOf = useMemo(() => {
    if (!collectionViewHasRowActions(definition)) return undefined
    return (record: CollectionViewRow<D>): ReactNode => {
      const actions = resolveCollectionViewRowActions(
        definition,
        record,
        catalogs,
      )
      if (actions.length === 0) return null
      const id = String(recordField(record, keyField))
      return (
        <CollectionViewRowMenu
          actions={actions}
          icons={icons}
          label={formatCollectionViewText(resolved.recordActions, {
            label: String(recordField(record, labelField)),
          })}
          onRun={(action, choice) => runRowAction(action, id, choice)}
        />
      )
    }
  }, [
    catalogs,
    definition,
    icons,
    keyField,
    labelField,
    resolved.recordActions,
    runRowAction,
  ])
  const sortByHeader = useLatestCallback((sortId: string) =>
    apply(
      headerSortChange(
        definition,
        current.sort,
        sortId,
      ) as CollectionViewChangeOf<D>,
    ),
  )
  const columns = useMemo(
    () =>
      createCollectionViewColumns<D, TOptions>({
        catalogs: catalogMap,
        cells,
        definition,
        descriptions,
        icons,
        locale,
        onHeaderSort: sortByHeader,
        options: options as TOptions,
        report,
        rowMenuOf,
        texts,
        timeZone,
      }),
    [
      catalogMap,
      cells,
      definition,
      descriptions,
      icons,
      locale,
      options,
      report,
      rowMenuOf,
      sortByHeader,
      texts,
      timeZone,
    ],
  )
  const sorting = useMemo(() => {
    const sort = current.sort
    const column =
      sort === null
        ? undefined
        : descriptions.find((description) => description.sort === sort.id)
    return sort === null || column === undefined
      ? []
      : [{ desc: sort.direction === 'desc', id: column.id }]
  }, [current.sort, descriptions])

  const onScreenIds = useMemo(
    () => new Set(rows.map((record) => String(recordField(record, keyField)))),
    [keyField, rows],
  )
  const select = (ids: readonly string[]) =>
    apply({
      selectedIds: ids.filter((id) => onScreenIds.has(id)),
      type: 'select',
    })
  const selectRecord = useLatestCallback((id: string, selected: boolean) =>
    select(
      selected
        ? [...current.selectedIds, id]
        : current.selectedIds.filter((selectedId) => selectedId !== id),
    ),
  )
  const rowSelection = useMemo(
    () =>
      Object.fromEntries(current.selectedIds.map((id) => [id, true as const])),
    [current.selectedIds],
  )
  const columnVisibility = useMemo(
    () =>
      Object.fromEntries(
        descriptions.map(({ id }) => [
          id,
          (current.visibleColumns as readonly string[]).includes(id),
        ]),
      ),
    [current.visibleColumns, descriptions],
  )
  const subRecordsField = definition.record.subRecords?.field
  const getSubRows = useMemo(
    () =>
      subRecordsField === undefined
        ? undefined
        : (record: CollectionViewRow<D>) => {
            const list = recordField(record, subRecordsField)
            return Array.isArray(list) && list.length > 0
              ? (list as CollectionViewRow<D>[])
              : undefined
          },
    [subRecordsField],
  )
  const expanded = useMemo(
    () =>
      Object.fromEntries(current.expandedIds.map((id) => [id, true as const])),
    [current.expandedIds],
  )
  const changeExpanded = (next: ExpandedState) => {
    if (next === true) return
    const toggled = toggledId(
      current.expandedIds,
      Object.keys(next).filter((id) => next[id]),
    )
    if (toggled === undefined) return
    apply({ expanded: toggled.added, id: toggled.id, type: 'expand' })
  }
  const drawsTree = subRecordsField !== undefined && current.showSubRecords
  const treeOptions = useMemo(
    () =>
      subRecordsField === undefined
        ? tableOptions
        : {
            ...(definition.selection
              ? selectableTreeOptions
              : recordTreeOptions),
            // useTable merges new options over the previous ones, so a
            // getSubRows that useDataTable stops passing would stay in place.
            getSubRows: drawsTree ? getSubRows : noSubRows,
          },
    [definition.selection, drawsTree, getSubRows, subRecordsField],
  )
  const { table } = useDataTable<CollectionViewRow<D>>({
    columnVisibility,
    columns,
    data: rows,
    enableExpanding: drawsTree,
    enableRowSelection: definition.selection === true,
    expanded,
    getRowId: (record) => String(recordField(record, keyField)),
    getSubRows,
    onExpandedChange: changeExpanded,
    onRowSelectionChange: (selection) =>
      select(Object.keys(selection).filter((id) => selection[id])),
    rowSelection,
    sorting,
    tableOptions: treeOptions,
  })

  const groupBy = kanbanGroupBy(definition, current.layout, current.groupBy)
  const groupLabels = useMemo(
    () =>
      groupBy === null
        ? null
        : collectionViewGroupLabels(definition, groupBy, catalogMap),
    [catalogMap, groupBy, definition],
  )
  const grouping =
    groupBy === null ? undefined : definition.groupings?.[groupBy]
  const groupField = grouping?.field
  const collapsedLabels = useMemo(
    () =>
      groupLabels === null
        ? undefined
        : current.collapsedGroupIds.map((id) => groupLabels.labelOf(id)),
    [current.collapsedGroupIds, groupLabels],
  )
  const changeCollapsedGroups = (next: readonly string[]) => {
    if (groupLabels === null || collapsedLabels === undefined) return
    const toggled = toggledId(collapsedLabels, next)
    if (toggled === undefined) return
    apply({
      collapsed: toggled.added,
      groupId: groupLabels.idOf(toggled.id) ?? toggled.id,
      type: 'collapseGroup',
    })
  }
  const groupIdPrefix = `${groupBy}:`
  const collapsedGroupIds = useMemo(
    () => current.collapsedGroupIds.map((id) => `${groupIdPrefix}${id}`),
    [current.collapsedGroupIds, groupIdPrefix],
  )
  const changeCollapsedGroupIds = (next: readonly string[]) => {
    const toggled = toggledId(
      current.collapsedGroupIds,
      next.map((id) => id.slice(groupIdPrefix.length)),
    )
    if (toggled === undefined) return
    apply({
      collapsed: toggled.added,
      groupId: toggled.id,
      type: 'collapseGroup',
    })
  }
  const getGroupToggleLabel = (group: string, collapsed: boolean) =>
    formatCollectionViewText(
      collapsed ? resolved.expandGroup : resolved.collapseGroup,
      { group },
    )
  const moves =
    onAction !== undefined && grouping?.movable === true
      ? {
          getRecordCanMove: (record: CollectionViewRow<D>) =>
            isAllowedBy(grouping.moveWhen, record),
          onRecordMove: ({
            card,
            sourceGroup,
            targetGroup,
          }: CollectionKanbanCardMove<CollectionViewRow<D>>) => {
            if (sourceGroup.id !== targetGroup.id) {
              onAction({
                groupBy: targetGroup.grouping,
                id: String(recordField(card, keyField)),
                to: targetGroup.value,
                type: 'move',
              } as CollectionViewAction<D>)
            }
            return false
          },
        }
      : {}
  const reschedules =
    onAction !== undefined && definition.events?.reschedule !== undefined

  const reorderable =
    definition.reorder === true &&
    onAction !== undefined &&
    current.sort === null &&
    current.groupBy === null
  const recordLabelOf = useLatestCallback((id: string) => {
    const record = rows.find(
      (candidate) => String(recordField(candidate, keyField)) === id,
    )
    return record === undefined ? id : String(recordField(record, labelField))
  })
  const reorderAnnouncements = useMemo<
    DataTableRowDragAnnouncements | undefined
  >(() => {
    if (!definition.reorder) return undefined
    const { reorder } = resolved
    return {
      end: ({ canceled, rowCount, rowId, toIndex }) =>
        canceled
          ? formatCollectionViewText(reorder.cancel, {
              label: recordLabelOf(rowId),
            })
          : formatCollectionViewText(reorder.drop, {
              label: recordLabelOf(rowId),
              position: toIndex + 1,
              total: rowCount,
            }),
      instructions: reorder.instructions,
      over: ({ overIndex, rowCount, rowId }) =>
        formatCollectionViewText(reorder.over, {
          label: recordLabelOf(rowId),
          position: overIndex + 1,
          total: rowCount,
        }),
      start: ({ index, rowCount, rowId }) =>
        formatCollectionViewText(reorder.start, {
          label: recordLabelOf(rowId),
          position: index + 1,
          total: rowCount,
        }),
    }
  }, [definition.reorder, recordLabelOf, resolved])

  const preferences = useMemo(
    () => ({ groupBy, layout: current.layout }),
    [current.layout, groupBy],
  )
  const drawnLayout = useDeferredValue(current.layout)
  const selectedIds = useMemo(
    () => new Set(current.selectedIds),
    [current.selectedIds],
  )
  const labels = definition.labels as CollectionViewSlotProps<
    D,
    TOptions
  >['labels']
  const renderers = useMemo(() => {
    const renderWith =
      (Part: CollectionViewRecordRenderer<D, TOptions>) =>
      (
        record: CollectionViewRow<D>,
        segment?: CalendarRecordRenderContext,
      ): ReactNode => {
        const id = String(recordField(record, keyField))
        return (
          <Part
            {...(segment === undefined ? {} : { segment })}
            catalogs={catalogMap}
            groupBy={groupBy}
            icons={icons}
            labels={labels}
            locale={locale}
            options={options as TOptions}
            record={record}
            report={report}
            rowMenu={rowMenuOf?.(record) ?? null}
            selected={selectedIds.has(id)}
            {...(definition.selection
              ? {
                  onSelectedChange: (selected: boolean) =>
                    selectRecord(id, selected),
                }
              : {})}
            texts={texts}
            timeZone={timeZone}
            visibleColumns={current.visibleColumns}
          />
        )
      }
    const calendarPart = recordParts?.calendar as
      | CollectionViewRecordRenderer<D, TOptions>
      | undefined
    return {
      calendar: calendarPart && renderWith(calendarPart),
      gallery: recordParts?.gallery && renderWith(recordParts.gallery),
      kanban: recordParts?.kanban && renderWith(recordParts.kanban),
      list: recordParts?.list && renderWith(recordParts.list),
    }
  }, [
    catalogMap,
    current.visibleColumns,
    definition.selection,
    groupBy,
    icons,
    keyField,
    labels,
    locale,
    options,
    recordParts,
    report,
    rowMenuOf,
    selectRecord,
    selectedIds,
    texts,
    timeZone,
  ])
  const collection = useMemo<CollectionRecords<CollectionViewRow<D>>>(
    () => ({
      getKey: (record) => String(recordField(record, keyField)),
      getLabel: (record) => String(recordField(record, labelField)),
      groupings: collectionViewGroupings<D, CollectionViewRow<D>>(
        definition,
        catalogMap,
        resolved.noGroupValue,
        locale,
      ),
      loadingLabel: resolved.loading,
      records: rows,
    }),
    [
      catalogMap,
      definition,
      keyField,
      labelField,
      locale,
      resolved.loading,
      resolved.noGroupValue,
      rows,
    ],
  )

  const slotProps: CollectionViewSlotProps<D, TOptions> = {
    catalogs: catalogMap,
    icons,
    labels,
    locale,
    options: options as TOptions,
    records,
    report,
    state,
    texts,
    timeZone,
  }
  const KanbanGroup = partSlots?.kanbanGroup
  const renderKanbanGroup =
    KanbanGroup === undefined || groupBy === null || groupLabels === null
      ? undefined
      : (column: KanbanColumnData<CollectionViewRow<D>>) => {
          const optionId = column.id.slice(groupIdPrefix.length)
          const value =
            optionId === 'unassigned' &&
            !groupLabels.optionIds.includes(optionId)
              ? null
              : optionId
          return (
            <KanbanGroup
              {...slotProps}
              group={{
                groupBy: groupBy as CollectionViewKanbanGroupProps<
                  D,
                  TOptions
                >['group']['groupBy'],
                label: column.title,
                records: column.cards,
                value,
              }}
            />
          )
        }
  const TableGroup = partSlots?.tableGroup
  const renderTableGroupCell =
    TableGroup === undefined || groupBy === null || groupField === undefined
      ? undefined
      : ({
          column,
          group,
          rows: groupRows,
        }: TableGroupCellContext<CollectionViewRow<D>>) => {
          if (!descriptions.some(({ id }) => id === column.id)) return null
          const groupRecords = groupRows.map((row) => row.original)
          const first = groupRecords[0]
          return (
            <TableGroup
              {...slotProps}
              column={
                column.id as CollectionViewTableGroupProps<
                  D,
                  TOptions
                >['column']
              }
              group={{
                groupBy: groupBy as CollectionViewTableGroupProps<
                  D,
                  TOptions
                >['group']['groupBy'],
                label: group,
                records: groupRecords,
                value:
                  first === undefined
                    ? (groupLabels?.idOf(group) ?? group)
                    : String(recordField(first, groupField)),
              }}
            />
          )
        }
  const renderSlot = (name: CollectionViewSlot): ReactNode => {
    const Part = partSlots?.[name]
    const extra = slots?.[name]
    if (Part === undefined && extra == null) return null
    return (
      <>
        {Part === undefined ? null : <Part {...slotProps} />}
        {extra}
      </>
    )
  }

  const selectionBar: SelectionActionsProp<CollectionViewRow<D>> | undefined =
    definition.selection
      ? ({ clearSelection, selectedRows }) => (
          <CollectionViewSelectionBar
            catalogs={catalogMap}
            definition={definition}
            handlers={handlers}
            icons={icons}
            locale={locale}
            onAction={report}
            onChange={apply}
            onClearSelection={clearSelection}
            records={records}
            reloading={pending && records.length > 0}
            selectedRows={selectedRows}
            state={state}
            texts={texts}
          />
        )
      : undefined

  const allSelected = table.getIsAllPageRowsSelected()
  const listHeader = definition.selection ? (
    <ListViewHeader>
      <ListViewHeaderSelect
        aria-label={resolved.selectAll}
        checked={allSelected}
        disabled={rows.length === 0}
        indeterminate={table.getIsSomePageRowsSelected() && !allSelected}
        onCheckedChange={(checked) =>
          table.toggleAllPageRowsSelected(checked === true)
        }
      />
    </ListViewHeader>
  ) : undefined

  const emptyMessage = filtered ? resolved.emptyFiltered : resolved.empty
  const tableLayout = {
    'aria-label': resolved.title,
    collapsedGroupIds: collapsedLabels,
    density: current.density,
    emptyMessage,
    getGroupToggleLabel,
    getRowGroup:
      groupLabels === null || groupField === undefined
        ? undefined
        : (record: CollectionViewRow<D>) => {
            const value = recordField(record, groupField)
            return value == null ||
              !onScreenIds.has(String(recordField(record, keyField)))
              ? null
              : groupLabels.labelOf(String(value))
          },
    loadingLabel: resolved.loading,
    onCollapsedGroupIdsChange:
      groupLabels === null ? undefined : changeCollapsedGroups,
    renderGroupCell: renderTableGroupCell,
    selectionActions: selectionBar,
  }
  const named =
    resolved.title === undefined
      ? {}
      : { 'aria-label': resolved.title, role: 'region' }

  return (
    <CollectionFrame className={cn('h-full gap-4', className)} {...named}>
      <CollectionFrameHeader className="gap-4">
        <CollectionViewToolbar
          catalogs={catalogMap}
          counts={counts}
          definition={definition}
          description={toolbar}
          end={renderSlot('toolbarEnd')}
          icons={icons}
          locale={locale}
          onAction={report}
          onChange={apply}
          savedViewModified={savedViewModified}
          savedViews={savedViews}
          savedViewsPending={savedViewsPending}
          settings={settings}
          start={renderSlot('toolbarStart')}
          state={state}
          texts={texts}
        />
        {renderSlot('beforeRecords')}
      </CollectionFrameHeader>
      <CollectionFrameBody>
        {error ? (
          <CollectionViewError
            onRetry={() => report({ type: 'retry' })}
            texts={resolved}
          />
        ) : (
          <div
            className="flex min-h-0 min-w-0 flex-1 flex-col gap-3"
            data-slot="collection-content"
          >
            <CollectionProvider
              collection={collection}
              preferences={preferences}
            >
              <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">
                <CollectionLayoutOutlet
                  collection={collection}
                  datagrid={{
                    ...tableLayout,
                    table: table as unknown as DataGridTable<
                      CollectionViewRow<D>
                    >,
                  }}
                  datatable={{
                    ...tableLayout,
                    getRowCanOpen: (row) =>
                      isAllowedBy(definition.record.openWhen, row.original),
                    getRowOpenLabel: (row) =>
                      formatCollectionViewText(resolved.openRecord, {
                        label: String(recordField(row.original, labelField)),
                      }),
                    onRowMove: reorderable
                      ? ({ fromIndex, overRowId, rowId, toIndex }) =>
                          onAction?.({
                            fromIndex,
                            id: rowId,
                            overId: overRowId,
                            toIndex,
                            type: 'reorder',
                          } as CollectionViewAction<D>)
                      : undefined,
                    onRowOpen: onAction
                      ? (row) =>
                          onAction({
                            id: String(recordField(row.original, keyField)),
                            type: 'open',
                          })
                      : undefined,
                    rowDragAnnouncements: reorderAnnouncements,
                    table,
                  }}
                  calendar={
                    calendar && renderers.calendar
                      ? {
                          ...calendar,
                          loadingLabel: resolved.loading,
                          locale,
                          onRecordReschedule: reschedules
                            ? (change) => {
                                onAction({
                                  event: 'reschedule',
                                  payload: change,
                                  type: 'event',
                                } as CollectionViewAction<D>)
                                return false
                              }
                            : undefined,
                          renderRecord: renderers.calendar,
                          timeZone: resolveTimeZone(timeZone),
                        }
                      : undefined
                  }
                  emptyMessage={emptyMessage}
                  kanban={{
                    emptyGroupLabel: resolved.emptyColumn,
                    ...moves,
                    ...(renderKanbanGroup === undefined
                      ? {}
                      : { renderHeaderActions: renderKanbanGroup }),
                  }}
                  list={{
                    collapsedGroupIds,
                    emptyGroupLabel: resolved.emptyGroup,
                    getGroupToggleLabel,
                    header: listHeader,
                    onCollapsedGroupIdsChange: changeCollapsedGroupIds,
                  }}
                  loading={pending}
                  renderGalleryRecord={renderers.gallery}
                  renderKanbanRecord={renderers.kanban}
                  renderListRecord={renderers.list}
                />
                {drawnLayout === 'datatable' ||
                drawnLayout === 'datagrid' ? null : (
                  <SelectionActions
                    selectionActions={selectionBar}
                    slot="collection-view-selection-actions"
                    table={table}
                  />
                )}
              </div>
              <CollectionViewFooter
                definition={definition}
                onChange={apply}
                page={current.page}
                pageCount={drawnLayout === 'kanban' ? undefined : pageCount}
                pageSize={current.pageSize ?? pageSize}
                slot={renderSlot('footer')}
                texts={texts}
                total={total}
              />
            </CollectionProvider>
          </div>
        )}
      </CollectionFrameBody>
    </CollectionFrame>
  )
}
