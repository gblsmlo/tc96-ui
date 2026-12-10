'use client'

import { defaultDateLocale } from '@tc96/ui/helpers/date'
import { cn } from '@tc96/utils'
import {
  type ComponentType,
  type ReactNode,
  useDeferredValue,
  useMemo,
} from 'react'
import {
  CollectionFrame,
  CollectionFrameBody,
  CollectionFrameHeader,
} from '../../../collection/composition/collection-frame'
import { CollectionLayoutOutlet } from '../../../collection/composition/collection-layout-outlet'
import {
  SelectionActions,
  type SelectionActionsProp,
} from '../../../collection/shared/components/selection-actions'
import { useLatestCallback } from '../../../collection/shared/hooks/use-latest-callback'
import { CollectionProvider } from '../../../collection/store/collection-provider'
import type { CollectionDefinition } from '../../../collection/types/collection'
import { useDataTable } from '../../../data-table/use-data-table'
import {
  type CollectionViewRow,
  createCollectionViewColumns,
  recordField,
} from '../../components/collection-view-columns'
import { CollectionViewError } from '../../components/collection-view-error'
import { CollectionViewFooter } from '../../components/collection-view-footer'
import { CollectionViewSelectionBar } from '../../components/collection-view-selection-bar'
import { CollectionViewToolbar } from '../../components/collection-view-toolbar'
import { useCollectionViewState } from '../../hooks/use-collection-view-state'
import { collectionViewGroupLabels } from '../../lib/group-labels'
import { isAllowedBy } from '../../lib/is-allowed-by'
import { resolveCollectionViewColumns } from '../../lib/resolve-collection-view-columns'
import { resolveCollectionViewSettings } from '../../lib/resolve-collection-view-settings'
import {
  formatCollectionViewText,
  resolveCollectionViewTexts,
} from '../../lib/resolve-collection-view-texts'
import { resolveCollectionViewToolbar } from '../../lib/resolve-collection-view-toolbar'
import type {
  CollectionViewInput,
  CollectionViewTexts,
} from '../../types/definition'
import type {
  CollectionViewCatalogsOf,
  CollectionViewCell,
  CollectionViewIcon,
  CollectionViewProps,
  CollectionViewRecordRenderer,
  CollectionViewRun,
  CollectionViewSlot,
  CollectionViewSlotProps,
} from '../../types/parts'
import type {
  CollectionViewAction,
  CollectionViewState,
} from '../../types/state'

interface LooseParts<D, TOptions> {
  cells: Readonly<Record<string, CollectionViewCell<D, TOptions> | undefined>>
  icons?: Readonly<Record<string, CollectionViewIcon | undefined>>
  options?: TOptions
  records?: {
    readonly gallery?: CollectionViewRecordRenderer<D, TOptions>
    readonly list?: CollectionViewRecordRenderer<D, TOptions>
  }
  slots?: {
    readonly [S in CollectionViewSlot]?: ComponentType<
      CollectionViewSlotProps<D, TOptions>
    >
  }
}

type AddedActionHandlers = Readonly<
  Record<string, ((run: CollectionViewRun) => void) | undefined>
>

const noIcons: Readonly<Record<string, CollectionViewIcon | undefined>> = {}

/** One collection screen from a definition and a parts map: the frame, the toolbar with the view switcher and the display menu, the layout in `state.layout`, the selection bar, the pagination and the loading, empty and error states. It fetches, filters, sorts, paginates and persists nothing: each gesture reports one state change through `onStateChange` and at most one request through `onAction`. It draws the `datatable`, `list` and `gallery` layouts, the last two through `parts.records`, and offers the declared ones as tabs of the display menu; a state on `kanban`, `calendar` or `datagrid` throws in this version. */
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
    pageSize,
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
  const handlers = (props as unknown as { actions?: AddedActionHandlers })
    .actions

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
  const columns = useMemo(
    () =>
      createCollectionViewColumns<D, TOptions>({
        catalogs: catalogMap,
        cells,
        definition,
        descriptions,
        icons,
        locale,
        options: options as TOptions,
        report,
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
      texts,
      timeZone,
    ],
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
  const { table } = useDataTable<CollectionViewRow<D>>({
    columnVisibility,
    columns,
    data: rows,
    enableRowSelection: definition.selection === true,
    getRowId: (record) => String(recordField(record, keyField)),
    onRowSelectionChange: (selection) => {
      const onScreen = new Set(
        rows.map((record) => String(recordField(record, keyField))),
      )
      apply({
        selectedIds: Object.keys(selection).filter(
          (id) => selection[id] && onScreen.has(id),
        ),
        type: 'select',
      })
    },
    rowSelection,
  })

  const groupLabels = useMemo(
    () =>
      current.groupBy === null
        ? null
        : collectionViewGroupLabels(definition, current.groupBy, catalogMap),
    [catalogMap, current.groupBy, definition],
  )
  const groupField =
    current.groupBy === null
      ? undefined
      : definition.groupings?.[current.groupBy]?.field
  const collapsedLabels = useMemo(
    () =>
      groupLabels === null
        ? undefined
        : current.collapsedGroupIds.map((id) => groupLabels.labelOf(id)),
    [current.collapsedGroupIds, groupLabels],
  )
  const changeCollapsedGroups = (next: readonly string[]) => {
    if (groupLabels === null || collapsedLabels === undefined) return
    const added = next.find((label) => !collapsedLabels.includes(label))
    const removed = collapsedLabels.find((label) => !next.includes(label))
    const label = added ?? removed
    if (label === undefined) return
    apply({
      collapsed: added !== undefined,
      groupId: groupLabels.idOf(label) ?? label,
      type: 'collapseGroup',
    })
  }

  const preferences = useMemo(
    () => ({ groupBy: null, layout: current.layout }),
    [current.layout],
  )
  const drawnLayout = useDeferredValue(current.layout)
  const selectedIds = useMemo(
    () => new Set(current.selectedIds),
    [current.selectedIds],
  )
  const renderers = useMemo(() => {
    const renderWith =
      (Part: CollectionViewRecordRenderer<D, TOptions>) =>
      (record: CollectionViewRow<D>): ReactNode => (
        <Part
          catalogs={catalogMap}
          icons={icons}
          locale={locale}
          options={options as TOptions}
          record={record}
          report={report}
          selected={selectedIds.has(String(recordField(record, keyField)))}
          texts={texts}
          timeZone={timeZone}
          visibleColumns={current.visibleColumns}
        />
      )
    return {
      gallery: recordParts?.gallery && renderWith(recordParts.gallery),
      list: recordParts?.list && renderWith(recordParts.list),
    }
  }, [
    catalogMap,
    current.visibleColumns,
    icons,
    keyField,
    locale,
    options,
    recordParts,
    report,
    selectedIds,
    texts,
    timeZone,
  ])
  const collection = useMemo<CollectionDefinition<CollectionViewRow<D>>>(
    () => ({
      getKey: (record) => String(recordField(record, keyField)),
      getLabel: (record) => String(recordField(record, labelField)),
      groupings: [],
      loadingLabel: resolved.loading,
      records: rows,
    }),
    [keyField, labelField, resolved.loading, rows],
  )

  const slotProps: CollectionViewSlotProps<D, TOptions> = {
    catalogs: catalogMap,
    icons,
    locale,
    options: options as TOptions,
    records,
    report,
    state,
    texts,
    timeZone,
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

  const emptyMessage = filtered ? resolved.emptyFiltered : resolved.empty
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
            data-slot="collection-view-body"
          >
            <CollectionProvider
              collection={collection}
              preferences={preferences}
            >
              <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">
                <CollectionLayoutOutlet
                  collection={collection}
                  datatable={{
                    'aria-label': resolved.title,
                    collapsedGroupIds: collapsedLabels,
                    emptyMessage,
                    getGroupToggleLabel: (group, collapsed) =>
                      formatCollectionViewText(
                        collapsed
                          ? resolved.expandGroup
                          : resolved.collapseGroup,
                        { group },
                      ),
                    getRowCanOpen: (row) =>
                      isAllowedBy(definition.record.openWhen, row.original),
                    getRowGroup:
                      groupLabels === null || groupField === undefined
                        ? undefined
                        : (record) => {
                            const value = recordField(record, groupField)
                            return value == null
                              ? null
                              : groupLabels.labelOf(String(value))
                          },
                    getRowOpenLabel: (row) =>
                      formatCollectionViewText(resolved.openRecord, {
                        label: String(recordField(row.original, labelField)),
                      }),
                    loadingLabel: resolved.loading,
                    onCollapsedGroupIdsChange:
                      groupLabels === null ? undefined : changeCollapsedGroups,
                    onRowOpen: onAction
                      ? (row) =>
                          onAction({
                            id: String(recordField(row.original, keyField)),
                            type: 'open',
                          })
                      : undefined,
                    selectionActions: selectionBar,
                    table,
                  }}
                  emptyMessage={emptyMessage}
                  loading={pending}
                  renderGalleryRecord={renderers.gallery}
                  renderListRecord={renderers.list}
                />
                {drawnLayout === 'datatable' ? null : (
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
                pageCount={pageCount}
                pageSize={pageSize}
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
