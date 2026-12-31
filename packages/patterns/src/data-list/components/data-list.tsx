'use client'

import { Empty, EmptyDescription } from '@tc96/primitives/empty'
import { useVocabulary } from '@tc96/primitives/lib/locale'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Separator } from '@tc96/primitives/separator'
import { cn } from '@tc96/utils'
import {
  Fragment,
  type ReactNode,
  useCallback,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useLatestCallback } from '../../layout-shared/hooks/use-latest-callback'
import { useLoadingRowCount } from '../../layout-shared/hooks/use-loading-row-count'
import {
  scrollbarInsetStyle,
  useScrollbarInsets,
} from '../../layout-shared/hooks/use-scrollbar-insets'
import { collectionHeaderSurfaceClass } from '../../layout-shared/lib/collection-header'
import { projectCollection } from '../../layout-shared/lib/project-collection'
import {
  DEFAULT_LOADING_ROWS,
  skeletonKeys,
} from '../../layout-shared/lib/skeleton-keys'
import type {
  CollectionGroup,
  CollectionGroupingId,
  CollectionRecords,
} from '../../layout-shared/types/collection-records'
import type { CollectionViewStatusProps } from '../../layout-shared/types/view-status'
import {
  type DataListColumnSizing,
  DataListColumnSizingContext,
} from './data-list-column-sizing'
import { DataListGroup, type DataListGroupActions } from './data-list-group'
import { DataListRowHeadingLevelContext } from './data-list-row'
import {
  DataListRowSkeleton,
  type DataListRowSkeletonAnatomy,
} from './data-list-row-skeleton'
import {
  type DataListColumn,
  DataListColumnsHeader,
  type DataListHeaderSelectProps,
  dataListIconStart,
  dataListLabelStart,
} from './data-list-header'
import {
  DataListItem,
  type DataListTree,
  DataListTreeContext,
} from './data-list-item'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultCollectionLayoutTexts } from '../../layout-shared/lib/texts'

export type { DataListColumn }

/** Props of `DataList`. */
export interface DataListProps<
  TRecord,
> extends CollectionViewStatusProps<DataListRowSkeletonAnatomy> {
  /** The collection definition with its records and groupings. */
  collection: CollectionRecords<TRecord>
  /**
   * Groups already prepared by the consumer, instead of those projected from
   * `collection`.
   */
  groups?: readonly CollectionGroup<TRecord>[]
  /** Controlled ids of the collapsed groups. */
  collapsedGroupIds?: readonly string[]
  /**
   * An empty group starts collapsed. A manual choice wins, and an untouched
   * group reopens when it gets items.
   *
   * Ignored when `collapsedGroupIds` is passed: the array is the authority.
   */
  collapseEmptyGroups?: boolean
  /** Initial collapsed groups when uncontrolled. */
  defaultCollapsedGroupIds?: readonly string[]
  /** Draws a divider between the rows. */
  separated?: boolean
  /** Text, or a function of the group, shown in an empty group. */
  emptyGroupLabel?: ReactNode | ((group: CollectionGroup<TRecord>) => ReactNode)
  /** Header actions of a group. */
  getGroupActions?: (
    group: CollectionGroup<TRecord>,
  ) => DataListGroupActions | undefined
  /** Accessible name of the group collapse button. */
  getGroupToggleLabel?: (group: string, collapsed: boolean) => string
  /** A ready header; wins over `columns`. */
  header?: ReactNode
  /** Header columns. The first one without `className` takes `min-w-80 flex-1`. */
  columns?: readonly DataListColumn[]
  /** Renders a selection checkbox in the header, before the first column. */
  selection?: DataListHeaderSelectProps
  /** `null` reads the collection as a flat list, with no group header or collapse. */
  grouping: CollectionGroupingId | null
  /** Called with the effective collapsed group ids. */
  onCollapsedGroupIdsChange?: (groupIds: readonly string[]) => void
  /** Replaces the group title. */
  renderGroupTitle?: (group: CollectionGroup<TRecord>) => ReactNode
  /** Returns the row of a record, usually built from the `DataListRow` parts. */
  renderRecord: (record: TRecord) => ReactNode
  /**
   * The sub-records of a record, drawn through `renderRecord` right under it
   * while it is expanded, at any depth. A row shows its toggle only where it
   * places `DataListRowExpandToggle`. Sub-records are not counted in the group.
   */
  getSubRecords?: (record: TRecord) => readonly TRecord[] | undefined
  /** Controlled keys of the expanded records. */
  expandedIds?: readonly string[]
  /** Initial expanded records when uncontrolled; every record starts collapsed by default. */
  defaultExpandedIds?: readonly string[]
  /** Called with the next expanded keys when a toggle is pressed. */
  onExpandedIdsChange?: (ids: readonly string[]) => void
  /** Header edges resize columns, all but the first, which takes the remaining width. A row field follows its column with `columnId`. Defaults to false. */
  enableColumnResizing?: boolean
  /** Controlled width in pixels of each resized column, by column id. */
  columnSizing?: DataListColumnSizing
  /** Initial widths when uncontrolled. */
  defaultColumnSizing?: DataListColumnSizing
  /** Called with every resized width when a column is resized. */
  onColumnSizingChange?: (columnSizing: DataListColumnSizing) => void
  /** Accessible name of a column's resize handle, given the column label. Defaults to `Resize column {label}`. */
  getResizeLabel?: (columnLabel: string) => string
  /** Class on the list wrapper. */
  className?: string
  /** Accessible name of the list; with it the wrapper is a `region`. */
  'aria-label'?: string
  /** Accessible name of the expand toggle. Defaults to `Expand {label}` and `Collapse {label}` with the record label. */
  getExpandToggleLabel?: (record: TRecord, expanded: boolean) => string
}

const NO_COLUMN_SIZING: DataListColumnSizing = {}

/**
 * A flat or grouped list of one collection. Controlled: the consumer passes
 * the collection, the grouping and `renderRecord`.
 */
export function DataList<TRecord>({
  collection,
  groups: preparedGroups,
  collapsedGroupIds: controlledCollapsedGroupIds,
  collapseEmptyGroups = false,
  defaultCollapsedGroupIds = [],
  separated = false,
  emptyGroupLabel: emptyGroupLabelProp,
  emptyMessage: emptyMessageProp,
  getGroupActions,
  getGroupToggleLabel,
  columns,
  grouping,
  header: headerProp,
  loading = false,
  loadingAnatomy,
  loadingCount,
  loadingLabel,
  onCollapsedGroupIdsChange,
  renderGroupTitle,
  renderRecord,
  selection,
  getSubRecords,
  expandedIds: controlledExpandedIds,
  defaultExpandedIds = [],
  onExpandedIdsChange,
  getExpandToggleLabel,
  enableColumnResizing = false,
  columnSizing: controlledColumnSizing,
  defaultColumnSizing = NO_COLUMN_SIZING,
  onColumnSizingChange,
  getResizeLabel: getResizeLabelProp,
  className,
  'aria-label': ariaLabel,
}: DataListProps<TRecord>) {
  const texts = usePatternTexts('layouts', defaultCollectionLayoutTexts)
  const {
    collection: { collapseRecord, expandRecord },
    viewStatus: viewStatusLabels,
  } = useVocabulary()
  const emptyGroupLabel = emptyGroupLabelProp ?? viewStatusLabels.emptyGroup
  const emptyMessage = emptyMessageProp ?? viewStatusLabels.empty
  const getResizeLabel = getResizeLabelProp ?? texts.resizeColumn
  const flatLoadingCount = useLoadingRowCount({
    explicit: loadingCount,
    fallback: DEFAULT_LOADING_ROWS,
    pageSize: undefined,
    rowCount: collection.records.length,
  })
  const [choices, setChoices] = useState<Readonly<Record<string, boolean>>>(
    () =>
      Object.fromEntries(
        defaultCollapsedGroupIds.map((groupId) => [groupId, true]),
      ),
  )
  const groups = useMemo(
    () =>
      preparedGroups ??
      (grouping === null
        ? []
        : projectCollection(collection, grouping, texts.noValue)),
    [collection, grouping, preparedGroups, texts.noValue],
  )
  const flat = grouping === null && preparedGroups === undefined
  const flatRecords = flat ? collection.records : []

  const resolveCollapsed = (
    group: CollectionGroup<TRecord>,
    choice: boolean | undefined,
  ) => choice ?? (collapseEmptyGroups && group.count === 0 && !loading)

  const isCollapsed = (group: CollectionGroup<TRecord>) =>
    controlledCollapsedGroupIds
      ? controlledCollapsedGroupIds.includes(group.id)
      : resolveCollapsed(group, choices[group.id])

  const setGroupCollapsed = (groupId: string, collapsed: boolean) => {
    if (controlledCollapsedGroupIds) {
      onCollapsedGroupIdsChange?.(
        collapsed
          ? [
              ...controlledCollapsedGroupIds.filter((id) => id !== groupId),
              groupId,
            ]
          : controlledCollapsedGroupIds.filter((id) => id !== groupId),
      )
      return
    }

    const nextChoices = { ...choices, [groupId]: collapsed }
    setChoices(nextChoices)
    onCollapsedGroupIdsChange?.(
      groups
        .filter((group) => resolveCollapsed(group, nextChoices[group.id]))
        .map((group) => group.id),
    )
  }

  const [ownExpandedIds, setOwnExpandedIds] = useState(defaultExpandedIds)
  const expandedIds = controlledExpandedIds ?? ownExpandedIds
  const setExpanded = useCallback(
    (id: string, expanded: boolean) => {
      const next = expanded
        ? [...expandedIds.filter((expandedId) => expandedId !== id), id]
        : expandedIds.filter((expandedId) => expandedId !== id)
      if (controlledExpandedIds === undefined) setOwnExpandedIds(next)
      onExpandedIdsChange?.(next)
    },
    [controlledExpandedIds, expandedIds, onExpandedIdsChange],
  )
  const { getKey, getLabel } = collection
  const tree = useMemo<DataListTree | null>(
    () =>
      getSubRecords === undefined
        ? null
        : {
            expandedIds: new Set(expandedIds),
            getKey: getKey as DataListTree['getKey'],
            getSubRecords: getSubRecords as DataListTree['getSubRecords'],
            getToggleLabel: (record, expanded) =>
              getExpandToggleLabel?.(record as TRecord, expanded) ??
              (expanded ? collapseRecord : expandRecord).replace(
                '{label}',
                getLabel(record as TRecord),
              ),
            setExpanded,
          },
    [
      collapseRecord,
      expandedIds,
      expandRecord,
      getExpandToggleLabel,
      getKey,
      getLabel,
      getSubRecords,
      setExpanded,
    ],
  )

  const [ownColumnSizing, setOwnColumnSizing] = useState(defaultColumnSizing)
  const columnSizing = controlledColumnSizing ?? ownColumnSizing
  const resizeColumn = useLatestCallback(
    (columnId: string, size: number | null) => {
      const { [columnId]: _previous, ...others } = columnSizing
      const next = size === null ? others : { ...others, [columnId]: size }
      if (controlledColumnSizing === undefined) setOwnColumnSizing(next)
      onColumnSizingChange?.(next)
    },
  )
  const resizeLabelOf = useLatestCallback(getResizeLabel)
  const sizing = useMemo(
    () =>
      enableColumnResizing
        ? { columnSizing, getResizeLabel: resizeLabelOf, resizeColumn }
        : null,
    [columnSizing, enableColumnResizing, resizeColumn, resizeLabelOf],
  )

  const header =
    headerProp ??
    (columns?.length ? (
      <DataListColumnsHeader
        columns={columns}
        expandInset={getSubRecords !== undefined}
        selection={selection}
      />
    ) : null)

  const titleStart =
    headerProp === undefined && columns?.length && selection
      ? dataListLabelStart(selection)
      : undefined

  const iconStart =
    headerProp === undefined && columns?.length && selection
      ? dataListIconStart(selection)
      : undefined
  const chevronInset =
    headerProp === undefined && columns?.length && selection
      ? selection.overlay && selection.mediaSize !== undefined
        ? (selection.mediaSize - 16) / 2
        : selection.inset
      : undefined

  const scrollAreaRef = useRef<HTMLDivElement>(null)
  useScrollbarInsets(scrollAreaRef, '[data-slot="data-list-header"]', '', false)

  return (
    <DataListColumnSizingContext value={sizing}>
      <ScrollArea
        aria-label={ariaLabel}
        aria-busy={loading ? 'true' : undefined}
        className={cn(
          'min-w-0 flex-1 rounded-md border bg-background',
          className,
        )}
        data-collection-grouping={grouping ?? undefined}
        data-slot="data-list"
        ref={scrollAreaRef}
        role={ariaLabel === undefined ? undefined : 'region'}
        verticalScrollbarProps={{ style: scrollbarInsetStyle }}
        viewportProps={{
          className:
            'mask-b-from-[calc(100%-min(var(--fade-size),var(--scroll-area-overflow-y-end)))] [--fade-size:1.5rem]',
        }}
      >
        {header ? (
          <div
            className={cn('sticky top-0 z-30', collectionHeaderSurfaceClass)}
            data-slot="data-list-header"
          >
            {header}
          </div>
        ) : null}
        <DataListTreeContext.Provider value={tree}>
          <div className="flex flex-col gap-1 p-1" data-slot="data-list-body">
            {flat || groups.length === 0 ? (
              <DataListRowHeadingLevelContext.Provider value={2}>
                <div
                  className="flex flex-col gap-0.5"
                  data-slot="data-list-items"
                >
                  {loading ? (
                    skeletonKeys('loading', flatLoadingCount).map(
                      (skeletonKey) => (
                        <DataListRowSkeleton
                          key={skeletonKey}
                          {...loadingAnatomy}
                          {...(loadingLabel ? { label: loadingLabel } : {})}
                        />
                      ),
                    )
                  ) : flatRecords.length ? (
                    flatRecords.map((record, position) => (
                      <Fragment key={collection.getKey(record)}>
                        {separated && position > 0 ? (
                          <Separator className="bg-border/40" />
                        ) : null}
                        <DataListItem
                          record={record}
                          renderRecord={renderRecord}
                        />
                      </Fragment>
                    ))
                  ) : (
                    <Empty>
                      <EmptyDescription>{emptyMessage}</EmptyDescription>
                    </Empty>
                  )}
                </div>
              </DataListRowHeadingLevelContext.Provider>
            ) : (
              groups.map((group) => {
                const actions = getGroupActions?.(group)

                return (
                  <DataListGroup
                    collapsed={isCollapsed(group)}
                    separated={separated}
                    emptyGroupLabel={
                      typeof emptyGroupLabel === 'function'
                        ? emptyGroupLabel(group)
                        : emptyGroupLabel
                    }
                    {...(getGroupToggleLabel ? { getGroupToggleLabel } : {})}
                    getKey={collection.getKey}
                    stickyBelowHeader={Boolean(header)}
                    {...(titleStart === undefined ? {} : { titleStart })}
                    {...(chevronInset === undefined ? {} : { chevronInset })}
                    {...(iconStart === undefined ? {} : { iconStart })}
                    group={group}
                    key={group.id}
                    loading={loading}
                    {...(loadingAnatomy ? { loadingAnatomy } : {})}
                    loadingCount={loadingCount ?? DEFAULT_LOADING_ROWS}
                    onCollapsedChange={(collapsed) =>
                      setGroupCollapsed(group.id, collapsed)
                    }
                    {...(renderGroupTitle ? { renderGroupTitle } : {})}
                    renderRecord={renderRecord}
                    {...(loadingLabel ? { loadingLabel } : {})}
                    {...(actions ? { actions } : {})}
                  />
                )
              })
            )}
          </div>
        </DataListTreeContext.Provider>
      </ScrollArea>
    </DataListColumnSizingContext>
  )
}
