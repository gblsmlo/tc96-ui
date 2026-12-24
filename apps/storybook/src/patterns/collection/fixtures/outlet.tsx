import {
  type CollectionLayout,
  type CollectionRecordChange,
  CollectionToolbar,
  ViewSettings,
  ViewSettingsSection,
  useDataGrid,
  useDataTable,
} from '@tc96/patterns'
import {
  CollectionFrame,
  CollectionFrameBody,
  CollectionFrameFooter,
  CollectionFrameHeader,
  type CollectionFrameHeight,
  CollectionFrameOverlay,
} from '@tc96/patterns/collection/composition/collection-frame'
import {
  type CollectionDataTableViewProps,
  type CollectionKanbanCardMove,
  type CollectionKanbanColumnState,
  CollectionLayoutOutlet,
} from '@tc96/patterns/collection/composition/collection-layout-outlet'
import {
  CollectionProvider,
  useCollectionPreferences,
} from '@tc96/patterns/collection/store/collection-provider'
import { Button } from '@tc96/primitives/button'
import { MenuItem } from '@tc96/primitives/menu'
import { useState } from 'react'
import {
  collectionToolbarPtBr,
  viewSettingsPtBr,
} from '../../../vocabulary/pt-br/patterns/collection.ts'
import { dataTablePtBr } from '../../../vocabulary/pt-br/patterns/data-table.ts'
import {
  kanbanColumnActionsPtBr,
  kanbanViewPtBr,
} from '../../../vocabulary/pt-br/patterns/kanban.ts'
import { statusLabels } from '../../../vocabulary/pt-br/vocabulary.ts'
import { layoutModes } from './default-collection'

interface Item {
  id: string
  status: 'done' | 'todo'
  title: string
}

export const firstItem: Item = {
  id: 'a',
  status: 'todo',
  title: 'Primeiro item',
}

const secondItem: Item = { id: 'b', status: 'done', title: 'Segundo item' }

const flatCollection = {
  getKey: (record: Item) => record.id,
  getLabel: (record: Item) => record.title,
  groupings: [],
  records: [firstItem],
}

const statusGrouping = {
  getGroupId: (record: Item) => record.status,
  id: 'status',
  label: 'Status',
  options: [
    { id: 'todo', label: statusLabels.todo },
    { id: 'done', label: statusLabels.done },
  ],
  setGroupId: (record: Item, groupId: string | null): Item =>
    groupId === 'todo' || groupId === 'done'
      ? { ...record, status: groupId }
      : record,
}

export const groupedCollection = {
  ...flatCollection,
  groupings: [statusGrouping],
}

const boardCollection = {
  ...groupedCollection,
  records: [firstItem, secondItem],
}

const renderTitle = (record: Item) => record.title

export function Frame({
  height,
  lines = 1,
}: Readonly<{
  height?: CollectionFrameHeight
  lines?: number
}>) {
  return (
    <div className="flex h-64 flex-col">
      <CollectionFrame height={height}>
        <CollectionFrameHeader>Toolbar</CollectionFrameHeader>
        <CollectionFrameBody aria-label="Tarefas">
          {Array.from({ length: lines }, (_, index) => (
            <button className="text-start" key={index} type="button">
              Registro {index + 1}
            </button>
          ))}
        </CollectionFrameBody>
        <CollectionFrameFooter>
          Paginação
          <CollectionFrameOverlay>Ações</CollectionFrameOverlay>
        </CollectionFrameFooter>
      </CollectionFrame>
    </div>
  )
}

export function SwitchableOutlet() {
  const { table } = useDataTable<Item>({
    columns: [{ accessorKey: 'title', header: 'Item' }],
    data: groupedCollection.records,
    getRowId: (record) => record.id,
  })
  const { table: gridTable } = useDataGrid<Item>({
    columns: [{ accessorKey: 'title', header: 'Item' }],
    data: groupedCollection.records,
    getRowId: (record) => record.id,
  })

  return (
    <CollectionProvider
      collection={groupedCollection}
      defaultPreferences={{ groupBy: 'status', layout: 'datatable' }}
    >
      <LayoutTabs />
      <CollectionLayoutOutlet
        calendar={{
          anchor: calendarAnchor,
          getRecordSchedule: () => null,
          mode: 'month',
          renderRecord: renderTitle,
          timeZone: 'UTC',
        }}
        collection={groupedCollection}
        datagrid={{ 'aria-label': 'Itens', table: gridTable }}
        datatable={{ 'aria-label': 'Itens', table }}
        renderGalleryRecord={renderTitle}
        renderKanbanRecord={renderTitle}
        renderListRecord={renderTitle}
      />
    </CollectionProvider>
  )
}

const calendarAnchor = new Date('2026-10-14T12:00:00.000Z')

const switchableLayouts = [
  { label: 'Tabela', layout: 'datatable' },
  { label: 'Lista', layout: 'list' },
  { label: 'Kanban', layout: 'kanban' },
] as const satisfies readonly { label: string; layout: CollectionLayout }[]

export function LayoutButtons() {
  const { preferences, setPreferences } = useCollectionPreferences()

  return (
    <div className="flex gap-2 p-2">
      {switchableLayouts.map(({ label, layout }) => (
        <Button
          aria-pressed={preferences.layout === layout}
          key={layout}
          onClick={() =>
            setPreferences((current) => ({ ...current, layout }), 'layout')
          }
          size="sm"
          variant="outline"
        >
          {label}
        </Button>
      ))}
    </div>
  )
}

function LayoutTabs() {
  const { preferences, setPreferences } = useCollectionPreferences()

  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings
          {...viewSettingsPtBr}
          mode={preferences.layout}
          modes={layoutModes}
          onClearFilters={() => undefined}
          onModeChange={(layout) =>
            setPreferences((current) => ({ ...current, layout }), 'layout')
          }
        >
          <ViewSettingsSection label="Seção">
            <MenuItem>Item</MenuItem>
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  )
}

export function PreferencesReadout() {
  const { preferences } = useCollectionPreferences()

  return (
    <p className="p-2 text-sm">
      {`${preferences.layout} · ${preferences.groupBy ?? 'none'}`}
    </p>
  )
}

export function Outlet({
  onRowOpen,
}: Readonly<{
  onRowOpen?: CollectionDataTableViewProps<Item>['onRowOpen']
}>) {
  const { table } = useDataTable<Item>({
    columns: [{ accessorKey: 'title', header: 'Item' }],
    data: flatCollection.records,
    getRowId: (record) => record.id,
  })

  return (
    <CollectionProvider
      collection={flatCollection}
      defaultPreferences={{ groupBy: null, layout: 'datatable' }}
    >
      <CollectionLayoutOutlet
        collection={flatCollection}
        datatable={{
          ...dataTablePtBr,
          'aria-label': 'Itens',
          onRowOpen,
          table,
        }}
        renderListRecord={renderTitle}
      />
    </CollectionProvider>
  )
}

export function Board({
  onRecordMove,
  onRecordChange,
}: Readonly<{
  onRecordMove?: (move: CollectionKanbanCardMove<Item>) => boolean
  onRecordChange?: (change: CollectionRecordChange<Item>) => boolean
}>) {
  return (
    <div className="flex h-96 flex-col">
      <CollectionProvider
        collection={boardCollection}
        defaultPreferences={{ groupBy: 'status', layout: 'kanban' }}
      >
        <CollectionLayoutOutlet
          collection={boardCollection}
          kanban={{
            ...kanbanViewPtBr,
            ...(onRecordMove ? { onRecordMove } : {}),
          }}
          onRecordChange={onRecordChange}
          renderKanbanRecord={renderTitle}
        />
      </CollectionProvider>
    </div>
  )
}

const swatches = [
  { label: 'Cinza', value: 'var(--color-slate-400)' },
  { label: 'Vermelho', value: 'var(--color-red-500)' },
]

export function BoardWithColumnSettings() {
  const [states, setStates] = useState<
    Record<string, CollectionKanbanColumnState>
  >({})
  const [collapsedGroupIds, setCollapsedGroupIds] = useState<readonly string[]>(
    [],
  )
  const update = (columnId: string, next: CollectionKanbanColumnState) =>
    setStates((current) => ({
      ...current,
      [columnId]: { ...current[columnId], ...next },
    }))

  return (
    <div className="flex h-96 flex-col">
      <CollectionProvider
        collection={boardCollection}
        defaultPreferences={{ groupBy: 'status', layout: 'kanban' }}
      >
        <CollectionLayoutOutlet
          collection={boardCollection}
          kanban={{
            collapsedGroupIds,
            getColumnState: (group) => states[group.id],
            getGroupActions: (group) => ({
              ...kanbanColumnActionsPtBr(group.title),
              colorOptions: swatches,
              onColorChange: (columnId, color) => update(columnId, { color }),
            }),
            onCollapsedGroupIdsChange: setCollapsedGroupIds,
          }}
          renderKanbanRecord={renderTitle}
        />
      </CollectionProvider>
    </div>
  )
}
