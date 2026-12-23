import {
  ArrowsDownUpIcon,
  GridFourIcon,
  PlusIcon,
  RadioButtonIcon,
  SignpostIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  type CalendarDate,
  type CalendarRecordSchedule,
  type CalendarViewMode,
  Collection,
  type CollectionAction,
  type CollectionCellProps,
  type CollectionDefinition,
  type CollectionGroup,
  type CollectionKanbanGroupProps,
  type CollectionLayout,
  type CollectionProps,
  type CollectionRecordChange,
  type CollectionRecordProps,
  type CollectionRecords,
  CollectionSearchField,
  type CollectionSlotProps,
  type CollectionStateOf,
  type CollectionTableGroupProps,
  CollectionToolbar,
  collectionType,
  DataGridPagination,
  defineCollection,
  defineCollectionParts,
  FilterCheckboxSubmenu,
  type FilterCheckboxSubmenuProps,
  FilterRadioSubmenu,
  fromZonedDateTime,
  initialCollectionState,
  KanbanCard,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
  ListRow,
  ListRowBody,
  ListRowExpandToggle,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowTitle,
  ListRowTrailing,
  SortRadioSubmenu,
  toZonedDateTime,
  useDataGrid,
  useDataTable,
  ViewSettings,
  type ViewSettingsMode,
  type ViewSettingsProps,
  ViewSettingsSection,
  ViewSwitcherItem,
  ViewSwitcherItems,
  ViewSwitcherMenu,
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
import { Action } from '@tc96/patterns/collection/shared/components/collection-action'
import {
  CollectionProvider,
  useCollectionPreferences,
} from '@tc96/patterns/collection/store/collection-provider'
import type {
  CollectionPreferences,
  CollectionPreferencesChangeDetails,
} from '@tc96/patterns/collection/types/collection'
import { EditableInputCell } from '@tc96/patterns/layout-shared/components/editable-input-cell'
import { Button } from '@tc96/primitives/button'
import { Card, CardHeader, CardTitle } from '@tc96/primitives/card'
import {
  enVocabularyLabels,
  propertyIcons,
  ptBRVocabularyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { MenuItem } from '@tc96/primitives/menu'
import {
  RadioGroupPrimitive,
  RadioPrimitive,
} from '@tc96/primitives/radio-group'
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/primitives/segmented-control'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { useMemo, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { Slot } from '../../test-utils/anatomy-slot'
import { metaComponent } from '../../test-utils/meta-component'
import { sleep } from '../../test-utils/sleep'
import {
  boardParts,
  boardView,
  type CollectionControls,
  collectionControlArgTypes,
  type Entry,
  EntryKanbanCard,
  EntryRow,
  entries,
  entriesParts,
  entriesView,
  entryCatalogs,
  entryCells,
  entryCounts,
  groupedEntries,
  layoutsParts,
  layoutsView,
  type ScheduleOptions,
  savedEntryViews,
  scheduleParts,
  scheduleView,
} from './collection-fixtures'
import {
  type CollectionItem,
  collectionItems,
  createItemCollection,
  itemCalendar,
  itemGridColumns,
  itemStatusOptions,
  itemTableColumns,
  layoutModes,
  renderItemCard,
  renderItemKanbanCard,
  renderItemRow,
} from './fixtures/default-collection'
import {
  type DocumentRecord,
  initialDocuments,
  kindOptionOf,
} from './fixtures/documents'
import { EntriesCollection } from './fixtures/entries'
import { RecordsPager } from './fixtures/records-pager'
import {
  propertyLabels,
  statusLabels,
} from '../../vocabulary/pt-br/vocabulary.ts'
import {
  collectionFilterSubmenuPtBr,
  collectionSearchFieldPtBr,
  collectionToolbarPtBr,
  viewSettingsPtBr,
} from '../../vocabulary/pt-br/patterns/collection.ts'
import { dataTablePtBr } from '../../vocabulary/pt-br/patterns/data-table.ts'
import {
  kanbanColumnActionsPtBr,
  kanbanViewPtBr,
} from '../../vocabulary/pt-br/patterns/kanban.ts'
import { dataGridPaginationPtBr } from '../../vocabulary/pt-br/patterns/data-grid.ts'

interface Item {
  id: string
  status: 'done' | 'todo'
  title: string
}

const firstItem: Item = { id: 'a', status: 'todo', title: 'Primeiro item' }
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

const groupedCollection = {
  ...flatCollection,
  groupings: [statusGrouping],
}

const boardCollection = {
  ...groupedCollection,
  records: [firstItem, secondItem],
}

const renderTitle = (record: Item) => record.title

interface BehaviorArgs {
  onClearFilters: () => void
  onCommit: (value: string) => void
  onModeChange: (mode: string) => void
  onRecordMove: (move: CollectionKanbanCardMove<Item>) => boolean
  onPreferencesChange: (
    preferences: CollectionPreferences,
    details: CollectionPreferencesChangeDetails,
  ) => void
  onRecordChange: (change: CollectionRecordChange<Item>) => boolean
  onRowOpen: NonNullable<CollectionDataTableViewProps<Item>['onRowOpen']>
  onSavePreference: () => void
  onValueChange: (value: string) => void
  onValuesChange: (value: string[]) => void
}

type CollectionStoryArgs = BehaviorArgs &
  CollectionControls & {
    actionState?: CollectionProps<CollectionDefinition>['actionState']
    catalogs?: unknown
    catalogsLoading?: unknown
    counts?: unknown
    defaultState?: object
    definition?: CollectionDefinition
    error?: boolean
    filtered?: boolean
    locale?: string
    onAction?: (action: never) => void
    onStateChange?: (next: never, change: never) => void
    pageCount?: number
    parts?: unknown
    pending?: boolean
    records?: readonly unknown[]
    savedViewModified?: boolean
    savedViews?: unknown
    state?: object
    timeZone?: string
    total?: number
  }

const StoryCollection = metaComponent<CollectionStoryArgs>(Collection)

const PAGE_SIZE = 5

const allItemsView = { label: 'Todos os itens', value: '' }

const statusFilterOptions = itemStatusOptions.map(
  ({ label, value }) => [value, label] as const,
)

function ItemCollection({
  action,
  actionLabel,
  empty,
  emptyMessage,
  height,
  layout: defaultLayout,
  loading,
  pagination,
  toolbar,
}: Readonly<CollectionControls>) {
  const [preferences, setPreferences] = useState<CollectionPreferences>({
    groupBy: 'status',
    layout: defaultLayout,
  })
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const { layout } = preferences

  const records = empty
    ? []
    : collectionItems.filter((item) => !status || item.status === status)
  const pagesRecords = pagination && (layout === 'list' || layout === 'gallery')
  const collection = createItemCollection(
    pagesRecords
      ? records.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
      : records,
  )
  const tableOptions = {
    data: records,
    enablePagination: pagination,
    getRowId: (item: CollectionItem) => item.id,
    pageSize: PAGE_SIZE,
  }
  const { table } = useDataTable<CollectionItem>({
    ...tableOptions,
    columns: itemTableColumns,
  })
  const { table: grid } = useDataGrid<CollectionItem>({
    ...tableOptions,
    columns: itemGridColumns,
  })

  const views = [allItemsView, ...itemStatusOptions]
  const activeView = views.find((view) => view.value === status) ?? views[0]
  const filterBy = (next: string) => {
    setStatus(next)
    setPage(1)
  }

  return (
    <div className={height === 'fill' ? 'flex h-dvh flex-col p-6' : 'p-6'}>
      <CollectionProvider
        collection={collection}
        onPreferencesChange={(next) => {
          setPreferences(next)
          setPage(1)
        }}
        preferences={preferences}
      >
        <CollectionFrame height={height}>
          {toolbar ? (
            <CollectionFrameHeader>
              <CollectionToolbar
                {...collectionToolbarPtBr}
                aria-label="Controles da coleção"
                left={
                  <ViewSwitcherMenu label={activeView.label}>
                    <ViewSwitcherItems>
                      {views.map((view) => (
                        <ViewSwitcherItem
                          key={view.value}
                          label={view.label}
                          onSelect={() => filterBy(view.value)}
                          selected={view === activeView}
                        />
                      ))}
                    </ViewSwitcherItems>
                  </ViewSwitcherMenu>
                }
                mode="plain"
                right={
                  <>
                    <ViewSettings
                      {...viewSettingsPtBr}
                      activeFilterCount={status ? 1 : 0}
                      mode={layout}
                      modes={layoutModes}
                      onClearFilters={() => filterBy('')}
                      onModeChange={(next) =>
                        setPreferences((current) => ({
                          ...current,
                          layout: next,
                        }))
                      }
                    >
                      <ViewSettingsSection label="Filtrado por">
                        <FilterRadioSubmenu
                          clearLabel="Qualquer status"
                          icon={propertyIcons.status}
                          label={propertyLabels.status}
                          onValueChange={filterBy}
                          options={statusFilterOptions}
                          value={status}
                        />
                      </ViewSettingsSection>
                    </ViewSettings>
                    {action ? (
                      <Action label={actionLabel} onClick={() => undefined} />
                    ) : null}
                  </>
                }
              />
            </CollectionFrameHeader>
          ) : null}
          <CollectionFrameBody aria-label="Visualização da coleção">
            <CollectionLayoutOutlet
              calendar={itemCalendar}
              collection={collection}
              datagrid={{ 'aria-label': 'Itens', table: grid }}
              datatable={{ 'aria-label': 'Itens', bordered: true, table }}
              emptyMessage={emptyMessage}
              loading={loading}
              renderGalleryRecord={renderItemCard}
              renderKanbanRecord={renderItemKanbanCard}
              renderListRecord={renderItemRow}
            />
          </CollectionFrameBody>
          {pagination && layout === 'datatable' ? (
            <CollectionFrameFooter>
              <DataGridPagination {...dataGridPaginationPtBr} table={table} />
            </CollectionFrameFooter>
          ) : null}
          {pagesRecords ? (
            <CollectionFrameFooter>
              <RecordsPager
                label="Paginação dos itens"
                onPageChange={setPage}
                page={page}
                pageCount={Math.max(1, Math.ceil(records.length / PAGE_SIZE))}
              />
            </CollectionFrameFooter>
          ) : null}
        </CollectionFrame>
      </CollectionProvider>
    </div>
  )
}

const meta = {
  args: {
    action: true,
    actionLabel: 'Novo item',
    empty: false,
    emptyMessage: 'Nenhum item com esses filtros.',
    height: 'content',
    layout: 'datatable',
    loading: false,
    pagination: true,
    toolbar: true,
  },
  argTypes: collectionControlArgTypes,
  component: metaComponent(Collection),
  parameters: { layout: 'fullscreen' },
  render: (args) => <ItemCollection key={args.layout} {...args} />,
  title: 'Patterns/Collection/Behaviors',
} satisfies Meta<CollectionStoryArgs>

export default meta

type Story = StoryObj<CollectionStoryArgs>

const entriesCanvas: Story = {
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-[1440px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 700 } },
    layout: 'padded',
  },
}

export const RowMenuMovesAndDeletes: Story = {
  ...entriesCanvas,
  render: () => <EntriesCollection />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const title = 'Intimação do processo 0012'
    const menuOf = () =>
      canvas.findByRole('button', { name: `Ações de ${title}` })
    await userEvent.click(await menuOf())
    for (const name of ['Abrir', 'Editar', 'Mover para', 'Excluir'])
      await expect(await screen.findByRole('menuitem', { name })).toBeVisible()
    await userEvent.click(screen.getByRole('menuitem', { name: 'Mover para' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Comercial' }),
    )
    await waitFor(() => {
      const row = canvas.getByText(title).closest('tr')
      expect(row && within(row).getByText('Comercial')).toBeVisible()
    })
    await userEvent.click(await menuOf())
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Excluir' }),
    )
    await waitFor(() => expect(canvas.queryByText(title)).toBeNull())
  },
}

const anatomyCollection = {
  getKey: (record: Item) => record.id,
  getLabel: (record: Item) => record.title,
  groupings: [],
  records: [
    { id: 'first', status: 'todo' as const, title: 'Primeiro item' },
    { id: 'second', status: 'done' as const, title: 'Segundo item' },
  ],
}

const frameSlots = [
  'collection',
  'collection-header',
  'collection-body',
  'collection-footer',
  'collection-overlay',
  'list-view',
]

export const Anatomy: Story = {
  render: () => (
    <div className="flex h-[32rem] flex-col p-6">
      <CollectionProvider
        collection={anatomyCollection}
        defaultPreferences={{ groupBy: null, layout: 'list' }}
      >
        <CollectionFrame height="fill">
          <CollectionFrameHeader>
            <CollectionToolbar
              {...collectionToolbarPtBr}
              right={
                <>
                  <ViewSettings
                    {...viewSettingsPtBr}
                    onClearFilters={() => undefined}
                  >
                    <ViewSettingsSection label="ViewSettingsSection">
                      <FilterRadioSubmenu
                        icon={RadioButtonIcon}
                        label="FilterRadioSubmenu"
                        onValueChange={() => undefined}
                        options={[]}
                      />
                    </ViewSettingsSection>
                  </ViewSettings>
                  <Action label="Action" onClick={() => undefined} />
                </>
              }
              left={
                <CollectionSearchField
                  {...collectionSearchFieldPtBr}
                  label="CollectionSearchField"
                  onCommit={() => undefined}
                  placeholder="CollectionSearchField"
                />
              }
            />
          </CollectionFrameHeader>
          <CollectionFrameBody aria-label="CollectionFrameBody">
            <CollectionLayoutOutlet
              collection={anatomyCollection}
              renderListRecord={() => <Slot name="renderListRecord" />}
            />
          </CollectionFrameBody>
          <CollectionFrameFooter>
            <RecordsPager
              label="Pagination"
              onPageChange={() => undefined}
              page={2}
              pageCount={3}
            />
            <CollectionFrameOverlay>
              <Slot name="CollectionFrameOverlay" />
            </CollectionFrameOverlay>
          </CollectionFrameFooter>
        </CollectionFrame>
      </CollectionProvider>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findAllByText('renderListRecord')

    for (const slot of frameSlots) {
      await expect(
        canvasElement.querySelector(`[data-slot="${slot}"]`),
      ).not.toBeNull()
    }
    await expect(
      canvasElement.querySelector('[data-slot="collection"]'),
    ).toHaveAttribute('data-height', 'fill')
    await expect(
      canvas.getByRole('searchbox', { name: 'CollectionSearchField' }),
    ).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Exibição' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Action' })).toBeVisible()
    await expect(
      canvas.getByRole('navigation', { name: 'Pagination' }),
    ).toBeVisible()
    await expect(canvas.getAllByText('renderListRecord')).toHaveLength(2)
  },
}

const closeMenus = async () => {
  await userEvent.keyboard('{Escape}{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

function Frame({ height }: Readonly<{ height?: CollectionFrameHeight }>) {
  return (
    <div className="flex h-64 flex-col">
      <CollectionFrame height={height}>
        <CollectionFrameHeader>Toolbar</CollectionFrameHeader>
        <CollectionFrameBody aria-label="Tarefas">
          Registros
        </CollectionFrameBody>
        <CollectionFrameFooter>
          Paginação
          <CollectionFrameOverlay>Ações</CollectionFrameOverlay>
        </CollectionFrameFooter>
      </CollectionFrame>
    </div>
  )
}

export const FillScrollsTheBody: Story = {
  render: () => <Frame height="fill" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = canvas.getByRole('region', { name: 'Tarefas' })

    await expect(getComputedStyle(body).overflowY).toBe('auto')
    await expect(
      getComputedStyle(canvas.getByText('Paginação')).position,
    ).not.toBe('sticky')
  },
}

export const ContentKeepsTheFooterUnderTheRecords: Story = {
  render: () => <Frame />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = canvas.getByRole('region', { name: 'Tarefas' })
    const footer = canvas.getByText('Paginação')
    const box = body.parentElement?.parentElement?.getBoundingClientRect()

    await expect(getComputedStyle(body).overflowY).toBe('auto')
    await expect(getComputedStyle(footer).position).toBe('sticky')
    await expect(footer.getBoundingClientRect().bottom).toBeLessThan(
      (box?.bottom ?? 0) - 64,
    )
  },
}

export const OverlayFloatsAboveTheFooter: Story = {
  render: () => <Frame />,
  play: async ({ canvasElement }) => {
    const footer = layoutRoot(canvasElement, 'collection-footer')
    const overlay = layoutRoot(canvasElement, 'collection-overlay')
    const footerBox = footer.getBoundingClientRect()
    const overlayBox = overlay.getBoundingClientRect()

    await expect(Math.round(footerBox.top - overlayBox.bottom)).toBe(12)
    await expect(Math.round(overlayBox.width)).toBe(Math.round(footerBox.width))
    await expect(getComputedStyle(overlay).pointerEvents).toBe('none')
    await expect(
      getComputedStyle(within(canvasElement).getByText('Ações')).pointerEvents,
    ).toBe('auto')
  },
}

function SwitchableOutlet({
  empty = false,
  layout,
  listLoading,
  loading,
  loadingLabel,
  switcher = 'buttons',
}: Readonly<{
  empty?: boolean
  layout: CollectionLayout
  listLoading?: boolean
  loading?: boolean
  loadingLabel?: string
  switcher?: 'buttons' | 'tabs'
}>) {
  const shown = {
    ...groupedCollection,
    ...(empty ? { records: [] } : {}),
    ...(loadingLabel ? { loadingLabel } : {}),
  }
  const { table } = useDataTable<Item>({
    columns: [{ accessorKey: 'title', header: 'Item' }],
    data: shown.records,
    getRowId: (record) => record.id,
  })
  const { table: gridTable } = useDataGrid<Item>({
    columns: [{ accessorKey: 'title', header: 'Item' }],
    data: shown.records,
    getRowId: (record) => record.id,
  })

  return (
    <CollectionProvider
      collection={shown}
      defaultPreferences={{ groupBy: 'status', layout }}
    >
      {switcher === 'tabs' ? <LayoutTabs /> : <LayoutButtons />}
      <CollectionLayoutOutlet
        calendar={{
          anchor: calendarAnchor,
          getRecordSchedule: () => null,
          mode: 'month',
          renderRecord: renderTitle,
          timeZone: 'UTC',
        }}
        collection={shown}
        datagrid={{ 'aria-label': 'Itens', table: gridTable }}
        datatable={{ 'aria-label': 'Itens', table }}
        loading={loading}
        {...(listLoading === undefined
          ? {}
          : { list: { loading: listLoading } })}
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
  { label: 'Planilha', layout: 'datagrid' },
  { label: 'Galeria', layout: 'gallery' },
  { label: 'Kanban', layout: 'kanban' },
  { label: 'Calendário', layout: 'calendar' },
] as const satisfies readonly { label: string; layout: CollectionLayout }[]

function LayoutButtons() {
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

const layoutSlots: readonly (readonly [string, string])[] = [
  ['Tabela', 'data-table'],
  ['Lista', 'list-view'],
  ['Planilha', 'data-grid'],
  ['Galeria', 'gallery-view'],
  ['Kanban', 'kanban-view'],
  ['Calendário', 'calendar-view'],
  ['Tabela', 'data-table'],
]

export const ModeTabsSwitchTheLayout: Story = {
  render: () => <SwitchableOutlet layout="datatable" switcher="tabs" />,
  play: async ({ canvasElement }) => {
    const slot = (name: string) =>
      canvasElement.querySelector(`[data-slot="${name}"]`)

    for (const [index, [nextLabel, nextSlot]] of layoutSlots.entries()) {
      if (index === 0) continue
      const [currentLabel, currentSlot] = layoutSlots[index - 1] ?? []
      if (!(currentLabel && currentSlot))
        throw new globalThis.Error('no previous layout')

      await userEvent.click(
        within(canvasElement).getByRole('button', { name: 'Exibição' }),
      )
      await expect(
        await screen.findByRole('menuitemradio', { name: currentLabel }),
      ).toHaveAttribute('aria-checked', 'true')
      await userEvent.click(
        screen.getByRole('menuitemradio', { name: nextLabel }),
      )
      await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
      await waitFor(() => expect(slot(nextSlot)).not.toBeNull())
      await expect(slot(currentSlot)).toBeNull()
    }
  },
}

const layoutRoot = (canvasElement: HTMLElement, slot: string) => {
  const root = canvasElement.querySelector(`[data-slot="${slot}"]`)
  if (!root) throw new globalThis.Error(`Missing [data-slot="${slot}"]`)
  return root
}

function PreferencesReadout() {
  const { preferences } = useCollectionPreferences()

  return (
    <p className="p-2 text-sm">
      {`${preferences.layout} · ${preferences.groupBy ?? 'none'}`}
    </p>
  )
}

export const UncontrolledStartsOnKanban: Story = {
  render: () => (
    <CollectionProvider collection={groupedCollection}>
      <PreferencesReadout />
    </CollectionProvider>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByText('kanban · status'),
    ).toBeVisible()
  },
}

export const ForwardsTheReasonOfAChange: Story = {
  args: { onPreferencesChange: fn() },
  render: ({ onPreferencesChange }) => (
    <CollectionProvider
      collection={groupedCollection}
      defaultPreferences={{ layout: 'datatable' }}
      onPreferencesChange={onPreferencesChange}
    >
      <LayoutButtons />
      <PreferencesReadout />
    </CollectionProvider>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByRole('button', { name: 'Lista' }))
    await expect(args.onPreferencesChange).toHaveBeenCalledOnce()
    await expect(args.onPreferencesChange).toHaveBeenLastCalledWith(
      { groupBy: 'status', layout: 'list' },
      { reason: 'layout' },
    )
    await expect(canvas.getByText('list · status')).toBeVisible()
  },
}

export const ControlledOnlyReports: Story = {
  args: { onPreferencesChange: fn() },
  render: ({ onPreferencesChange }) => (
    <CollectionProvider
      collection={groupedCollection}
      onPreferencesChange={onPreferencesChange}
      preferences={{ groupBy: null, layout: 'datatable' }}
    >
      <LayoutButtons />
      <PreferencesReadout />
    </CollectionProvider>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByRole('button', { name: 'Kanban' }))
    await expect(args.onPreferencesChange).toHaveBeenCalledOnce()
    await expect(args.onPreferencesChange).toHaveBeenLastCalledWith(
      { groupBy: null, layout: 'kanban' },
      { reason: 'layout' },
    )
    await expect(canvas.getByText('datatable · none')).toBeVisible()
  },
}

export const MountsTheActiveLayout: Story = {
  render: () => <SwitchableOutlet layout="datatable" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      within(canvas.getByRole('table', { name: 'Itens' })).getByText(
        'Primeiro item',
      ),
    ).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Galeria' }))
    await expect(canvas.queryByRole('table')).toBeNull()
    await expect(
      within(
        layoutRoot(canvasElement, 'gallery-view') as HTMLElement,
      ).getByText('Primeiro item'),
    ).toBeVisible()
  },
}

function Outlet({
  onRowOpen,
  withListRenderer = true,
}: Readonly<{
  onRowOpen?: BehaviorArgs['onRowOpen']
  withListRenderer?: boolean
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
        {...(withListRenderer ? { renderListRecord: renderTitle } : {})}
      />
    </CollectionProvider>
  )
}

export const NeedsOnlyTheActiveLayoutProps: Story = {
  render: () => <Outlet withListRenderer={false} />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('table', { name: 'Itens' }),
    ).toBeInTheDocument()
  },
}

export const ForwardsTheRowClick: Story = {
  args: { onRowOpen: fn() },
  render: ({ onRowOpen }) => <Outlet onRowOpen={onRowOpen} />,
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Abrir registro' }),
    )

    await expect(args.onRowOpen).toHaveBeenCalledOnce()
    await expect(args.onRowOpen).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: 'a', original: firstItem }),
    )
  },
}

export const LoadingReachesEveryLayout: Story = {
  render: () => <SwitchableOutlet empty layout="datatable" loading />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('table', { name: 'Itens' })).toHaveAttribute(
      'aria-busy',
      'true',
    )

    await userEvent.click(canvas.getByRole('button', { name: 'Lista' }))
    await expect(layoutRoot(canvasElement, 'list-view')).toHaveAttribute(
      'aria-busy',
      'true',
    )

    await userEvent.click(canvas.getByRole('button', { name: 'Kanban' }))
    await expect(layoutRoot(canvasElement, 'kanban-view')).toHaveAttribute(
      'aria-busy',
      'true',
    )

    await userEvent.click(canvas.getByRole('button', { name: 'Galeria' }))
    await expect(layoutRoot(canvasElement, 'gallery-view')).toHaveAttribute(
      'aria-busy',
      'true',
    )
    await expect(canvas.queryByText('Primeiro item')).not.toBeInTheDocument()

    await userEvent.click(canvas.getByRole('button', { name: 'Planilha' }))
    await expect(
      layoutRoot(canvasElement, 'data-grid').querySelector(
        '[aria-busy="true"]',
      ),
    ).not.toBeNull()

    await userEvent.click(canvas.getByRole('button', { name: 'Calendário' }))
    await expect(layoutRoot(canvasElement, 'calendar-view')).toHaveAttribute(
      'aria-busy',
      'true',
    )
  },
}

export const LoadingWithRecordsReloads: Story = {
  render: () => <SwitchableOutlet layout="list" loading />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const reloading = canvasElement.querySelector(
      '[data-slot="collection-layout-reloading"]',
    )

    await expect(reloading).toHaveAttribute('aria-busy', 'true')
    await expect(reloading).toHaveAttribute('inert')
    await expect(canvas.getByText('Primeiro item')).toBeInTheDocument()
    await expect(layoutRoot(canvasElement, 'list-view')).not.toHaveAttribute(
      'aria-busy',
    )
    await expect(
      canvasElement.querySelector(
        '[data-slot="collection-layout-reloading-status"]',
      ),
    ).not.toBeEmptyDOMElement()
  },
}

export const LoadingSpeaksTheDefinitionText: Story = {
  render: () => (
    <SwitchableOutlet
      empty
      layout="list"
      loading
      loadingLabel="Carregando itens do catálogo"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const labels = (slot: string) => [
      ...layoutRoot(canvasElement, slot).querySelectorAll('output[aria-label]'),
    ]

    await waitFor(() => expect(labels('list-view').length).toBeGreaterThan(0))
    for (const output of labels('list-view'))
      await expect(output).toHaveAttribute(
        'aria-label',
        'Carregando itens do catálogo',
      )

    await userEvent.click(canvas.getByRole('button', { name: 'Kanban' }))
    await waitFor(() => expect(labels('kanban-view').length).toBeGreaterThan(0))
    for (const output of labels('kanban-view'))
      await expect(output).toHaveAttribute(
        'aria-label',
        'Carregando itens do catálogo',
      )
  },
}

export const LayoutLoadingWins: Story = {
  render: () => (
    <SwitchableOutlet empty layout="list" listLoading={false} loading />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(layoutRoot(canvasElement, 'list-view')).not.toHaveAttribute(
      'aria-busy',
    )

    await userEvent.click(canvas.getByRole('button', { name: 'Tabela' }))
    await expect(canvas.getByRole('table', { name: 'Itens' })).toHaveAttribute(
      'aria-busy',
      'true',
    )
  },
}

function Board({
  onRecordMove,
  onRecordChange,
}: Readonly<Partial<Pick<BehaviorArgs, 'onRecordMove' | 'onRecordChange'>>>) {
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

function BoardWithColumnSettings() {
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

export const KanbanTakesTheGroupColorAndCollapsed: Story = {
  render: () => <BoardWithColumnSettings />,
  play: async ({ canvasElement }) => {
    const region = () =>
      within(canvasElement).getByRole('region', { name: /^A fazer/ })

    await userEvent.click(
      within(region()).getByRole('button', { name: /^Configurar seção/ }),
    )
    const marker = region().querySelector(
      '[data-slot="kanban-column-marker"] > span',
    )
    await expect(
      marker ? getComputedStyle(marker).backgroundColor : 'missing',
    ).not.toBe('rgba(0, 0, 0, 0)')

    const settings = within(await screen.findByRole('dialog'))
    await expect(settings.getByRole('radio', { name: 'Cinza' })).toBeChecked()
    await expect(
      settings.getByRole('radio', { name: 'Vermelho' }),
    ).not.toBeChecked()
    await userEvent.click(settings.getByRole('radio', { name: 'Vermelho' }))
    await expect(
      settings.getByRole('radio', { name: 'Vermelho' }),
    ).toBeChecked()

    await userEvent.click(
      settings.getByRole('switch', { name: 'Recolher coluna' }),
    )
    await waitFor(() =>
      expect(region().closest('[data-slot="kanban-column"]')).toHaveAttribute(
        'data-collapsed',
        'true',
      ),
    )

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

const dragOverlay = () => document.querySelector('[data-dnd-overlay]')

const column = (canvasElement: HTMLElement, name: string) =>
  within(
    within(canvasElement).getByRole('region', {
      name: new RegExp(`^${name}`),
    }),
  )

export const KanbanMoveCallsOnRecordChange: Story = {
  args: { onRecordChange: fn(() => true) },
  render: ({ onRecordChange }) => <Board onRecordChange={onRecordChange} />,
  play: async ({ args, canvasElement }) => {
    within(canvasElement)
      .getByRole('button', { name: 'Mover card Primeiro item' })
      .focus()
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).not.toBeEmptyDOMElement())
    await userEvent.keyboard('[ArrowRight]')
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).toBeEmptyDOMElement())

    await expect(args.onRecordChange).toHaveBeenCalledOnce()
    await expect(args.onRecordChange).toHaveBeenLastCalledWith({
      grouping: 'status',
      previousRecord: firstItem,
      reason: 'grouping',
      record: { ...firstItem, status: 'done' },
    })
  },
}

const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)))

const center = (element: Element) => {
  const { height, left, top, width } = element.getBoundingClientRect()
  return { clientX: left + width / 2, clientY: top + height / 2 }
}

async function dragWithPointer(from: Element, to: Element) {
  const pointer = {
    bubbles: true,
    button: 0,
    buttons: 1,
    cancelable: true,
    composed: true,
    isPrimary: true,
    pointerId: 1,
    pointerType: 'mouse',
  }
  const start = center(from)
  const end = center(to)
  const steps = 12

  from.dispatchEvent(new PointerEvent('pointerdown', { ...pointer, ...start }))
  for (let step = 1; step <= steps; step += 1) {
    document.dispatchEvent(
      new PointerEvent('pointermove', {
        ...pointer,
        clientX: start.clientX + ((end.clientX - start.clientX) * step) / steps,
        clientY: start.clientY + ((end.clientY - start.clientY) * step) / steps,
      }),
    )
    await nextFrame()
    await nextFrame()
  }
  document.dispatchEvent(
    new PointerEvent('pointerup', { ...pointer, buttons: 0, ...end }),
  )
}

export const KanbanOnMoveCardWins: Story = {
  args: { onRecordChange: fn(() => true), onRecordMove: fn(() => true) },
  render: ({ onRecordMove, onRecordChange }) => (
    <Board onRecordMove={onRecordMove} onRecordChange={onRecordChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await dragWithPointer(
      column(canvasElement, 'A fazer').getByText('Primeiro item'),
      column(canvasElement, 'Concluído').getByText('Segundo item'),
    )
    await waitFor(() => expect(dragOverlay()).toBeEmptyDOMElement())

    await waitFor(() => expect(args.onRecordMove).toHaveBeenCalledOnce())
    await expect(args.onRecordMove).toHaveBeenLastCalledWith(
      expect.objectContaining({
        card: firstItem,
        sourceGroup: expect.objectContaining({ value: 'todo' }),
        targetGroup: expect.objectContaining({ value: 'done' }),
      }),
    )
    await expect(args.onRecordChange).not.toHaveBeenCalled()
  },
}

const preparedSource: CollectionRecords<Item> = {
  getKey: (record) => record.id,
  getLabel: (record) => record.title,
  groupings: [],
  records: [{ id: 'ignored', status: 'todo', title: 'Ignored source item' }],
}

const preparedGroups: CollectionGroup<Item>[] = [
  {
    count: 0,
    grouping: 'external',
    id: 'empty-id',
    label: 'Empty prepared group',
    records: [],
    value: null,
  },
  {
    count: 900,
    grouping: 'external',
    id: 'stable-id',
    label: 'Prepared group',
    records: [{ id: 'prepared', status: 'todo', title: 'Prepared item' }],
    value: 'external',
  },
  {
    count: 1,
    grouping: 'external',
    id: 'another-id',
    label: 'Another prepared group',
    records: [{ id: 'another', status: 'done', title: 'Another item' }],
    value: 'another',
  },
]

const renderItem = (record: Item) => <span>{record.title}</span>

function PreparedOutlet({
  groupBy = null,
  groups = preparedGroups,
  layout,
}: Readonly<{
  groupBy?: string | null
  groups?: readonly CollectionGroup<Item>[]
  layout: CollectionLayout
}>) {
  return (
    <CollectionProvider
      collection={preparedSource}
      preferences={{ groupBy, layout }}
    >
      <CollectionLayoutOutlet
        collection={preparedSource}
        emptyMessage="Nenhum registro para exibir."
        groups={groups}
        renderKanbanRecord={renderItem}
        renderListRecord={renderItem}
      />
    </CollectionProvider>
  )
}

export const OutletListUsesPreparedGroups: Story = {
  render: () => <PreparedOutlet groupBy="undeclared" layout="list" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const labels = [
      'Empty prepared group',
      'Prepared group',
      'Another prepared group',
    ]
    const headings = labels.map((label) => canvas.getByText(label))

    for (const [index, heading] of headings.entries()) {
      const next = headings[index + 1]
      if (next)
        await expect(
          heading.compareDocumentPosition(next) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy()
    }
    await expect(canvas.getByText('Prepared item')).toBeInTheDocument()
    await expect(canvas.getByText('900')).toBeInTheDocument()
    await expect(canvas.queryByText('Ignored source item')).toBeNull()
  },
}

export const OutletEmptyGroupsNeverFallBack: Story = {
  render: () => <PreparedOutlet groups={[]} layout="list" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.queryByText('Ignored source item')).toBeNull()
    await expect(canvas.getByText('Nenhum registro para exibir.')).toBeVisible()
  },
}

export const OutletKanbanUsesPreparedGroups: Story = {
  render: () => <PreparedOutlet layout="kanban" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getAllByText('Prepared item').length).toBeGreaterThan(0)
    await expect(canvas.queryByText('Ignored source item')).toBeNull()
  },
}

export const OutletPassesTheListEmptyMessage: Story = {
  render: () => {
    const emptyCollection = { ...preparedSource, records: [] as Item[] }

    return (
      <CollectionProvider
        collection={emptyCollection}
        preferences={{ groupBy: null, layout: 'list' }}
      >
        <CollectionLayoutOutlet
          collection={emptyCollection}
          list={{ emptyMessage: 'Nothing here yet.' }}
          renderListRecord={renderItem}
        />
      </CollectionProvider>
    )
  },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByText('Nothing here yet.'),
    ).toBeInTheDocument()
  },
}

const searchbox = (canvasElement: HTMLElement) =>
  within(canvasElement).getByRole('searchbox', { name: 'Buscar contatos' })

export const SearchCommitsOnSubmit: Story = {
  args: { onCommit: fn() },
  render: ({ onCommit }) => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      left={
        <CollectionSearchField
          {...collectionSearchFieldPtBr}
          label="Buscar contatos"
          onCommit={onCommit}
          placeholder="Buscar contatos"
        />
      }
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.type(searchbox(canvasElement), '  ana  ')
    await expect(args.onCommit).not.toHaveBeenCalled()

    await userEvent.keyboard('{Enter}')
    await expect(args.onCommit).toHaveBeenCalledOnce()
    await expect(args.onCommit).toHaveBeenLastCalledWith('ana')
  },
}

export const SearchCommitsWhenEmptied: Story = {
  args: { onCommit: fn() },
  render: ({ onCommit }) => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      left={
        <CollectionSearchField
          {...collectionSearchFieldPtBr}
          label="Buscar contatos"
          onCommit={onCommit}
          placeholder="Buscar contatos"
          value="ana"
        />
      }
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.clear(searchbox(canvasElement))
    await expect(args.onCommit).toHaveBeenCalledOnce()
    await expect(args.onCommit).toHaveBeenLastCalledWith('')
  },
}

function ExternalSearchValue() {
  const [value, setValue] = useState('ana')

  return (
    <div className="flex items-center gap-2">
      <Button onClick={() => setValue('bruno')}>
        Voltar para a busca salva
      </Button>
      <CollectionToolbar
        {...collectionToolbarPtBr}
        left={
          <CollectionSearchField
            {...collectionSearchFieldPtBr}
            label="Buscar contatos"
            onCommit={setValue}
            value={value}
          />
        }
      />
    </div>
  )
}

export const SearchDraftFollowsTheValue: Story = {
  render: () => <ExternalSearchValue />,
  play: async ({ canvasElement }) => {
    const field = searchbox(canvasElement)

    await expect(field).toHaveValue('ana')
    await userEvent.type(field, 'x', {
      initialSelectionEnd: 3,
      initialSelectionStart: 3,
    })
    await expect(field).toHaveValue('anax')

    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: 'Voltar para a busca salva',
      }),
    )
    await expect(field).toHaveValue('bruno')
  },
}

const filterOptions = [
  ['person', 'Pessoa'],
  ['organization', 'Organização'],
] as const

function FilterSubmenu({
  loading,
  onValueChange,
  value,
}: Readonly<{
  loading?: boolean
  onValueChange: (value: string) => void
  value?: string
}>) {
  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings {...viewSettingsPtBr} onClearFilters={() => undefined}>
          <ViewSettingsSection label="Filtrado por">
            <FilterRadioSubmenu
              icon={RadioButtonIcon}
              clearLabel={collectionFilterSubmenuPtBr.clearLabel}
              label="Tipo"
              loading={loading}
              onValueChange={onValueChange}
              options={filterOptions}
              value={value}
            />
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  )
}

const openTypeSubmenu = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Exibição' }),
  )
  await userEvent.click(await screen.findByRole('menuitem', { name: 'Tipo' }))
}

export const FilterSubmenuMarksAndReturnsTheChoice: Story = {
  args: { onValueChange: fn() },
  render: ({ onValueChange }) => (
    <FilterSubmenu onValueChange={onValueChange} value="person" />
  ),
  play: async ({ args, canvasElement }) => {
    await openTypeSubmenu(canvasElement)

    await expect(
      await screen.findByRole('menuitemradio', { name: 'Pessoa' }),
    ).toHaveAttribute('aria-checked', 'true')

    await userEvent.click(
      screen.getByRole('menuitemradio', { name: 'Organização' }),
    )
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith('organization')
    await closeMenus()
  },
}

export const FilterSubmenuMarksAllWithoutValue: Story = {
  args: { onValueChange: fn() },
  render: ({ onValueChange }) => (
    <FilterSubmenu onValueChange={onValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await openTypeSubmenu(canvasElement)

    await expect(
      await screen.findByRole('menuitemradio', { name: 'Todos' }),
    ).toHaveAttribute('aria-checked', 'true')
    await expect(
      screen.getByRole('menuitemradio', { name: 'Pessoa' }),
    ).toHaveAttribute('aria-checked', 'false')
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await closeMenus()
  },
}

export const FilterSubmenuAllReturnsEmptyString: Story = {
  args: { onValueChange: fn() },
  render: ({ onValueChange }) => (
    <FilterSubmenu onValueChange={onValueChange} value="person" />
  ),
  play: async ({ args, canvasElement }) => {
    await openTypeSubmenu(canvasElement)

    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Todos' }),
    )
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith('')
    await closeMenus()
  },
}

export const FilterSubmenuLoading: Story = {
  args: { onValueChange: fn() },
  render: ({ onValueChange }) => (
    <FilterSubmenu loading onValueChange={onValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await openTypeSubmenu(canvasElement)

    const allOption = await screen.findByRole('menuitemradio', {
      name: 'Todos',
    })
    const submenu = allOption.closest('[role="menu"]') as HTMLElement
    await expect(submenu).toHaveAttribute('aria-busy', 'true')
    await expect(
      submenu.querySelectorAll('[data-slot="skeleton"]'),
    ).toHaveLength(3)
    await expect(within(submenu).getAllByRole('menuitemradio')).toEqual([
      allOption,
    ])

    await userEvent.click(allOption)
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith('')
    await closeMenus()
  },
}

const phaseOptions: FilterCheckboxSubmenuProps['options'] = [
  ['triage', 'Triagem'],
  {
    label: 'Conhecimento',
    options: [
      ['petition', 'Petição inicial'],
      ['hearing', 'Audiência'],
    ],
  },
  { label: 'Recursal', options: [['appeal', 'Apelação']] },
]

function PhaseFilterSubmenu({
  clearLabel,
  defaultValue = [],
  loading,
  onValueChange,
}: Readonly<{
  clearLabel?: string
  defaultValue?: readonly string[]
  loading?: boolean
  onValueChange: (value: string[]) => void
}>) {
  const [value, setValue] = useState(defaultValue)
  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings {...viewSettingsPtBr} onClearFilters={() => undefined}>
          <ViewSettingsSection label="Filtrado por">
            <FilterCheckboxSubmenu
              clearLabel={clearLabel}
              icon={SignpostIcon}
              label="Fase"
              loading={loading}
              onValueChange={(next) => {
                onValueChange(next)
                setValue(next)
              }}
              options={phaseOptions}
              value={value}
            />
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  )
}

const openPhaseSubmenu = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Exibição' }),
  )
  await userEvent.click(await screen.findByRole('menuitem', { name: 'Fase' }))
}

const phaseSubmenuOf = (item: HTMLElement) =>
  item.closest('[role="menu"]') as HTMLElement

export const CheckboxFilterTogglesWithoutClosing: Story = {
  args: { onValuesChange: fn() },
  render: ({ onValuesChange }) => (
    <PhaseFilterSubmenu onValueChange={onValuesChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await openPhaseSubmenu(canvasElement)

    const triage = await screen.findByRole('menuitemcheckbox', {
      name: 'Triagem',
    })
    await userEvent.click(triage)
    await expect(args.onValuesChange).toHaveBeenLastCalledWith(['triage'])
    await expect(triage).toBeVisible()
    await expect(triage).toHaveAttribute('aria-checked', 'true')

    await userEvent.click(
      screen.getByRole('menuitemcheckbox', { name: 'Apelação' }),
    )
    await expect(args.onValuesChange).toHaveBeenLastCalledWith([
      'triage',
      'appeal',
    ])

    await userEvent.click(triage)
    await expect(args.onValuesChange).toHaveBeenLastCalledWith(['appeal'])
    await expect(triage).toHaveAttribute('aria-checked', 'false')
    await expect(args.onValuesChange).toHaveBeenCalledTimes(3)
    await closeMenus()
  },
}

export const CheckboxFilterAnnouncesTheGroups: Story = {
  args: { onValuesChange: fn() },
  render: ({ onValuesChange }) => (
    <PhaseFilterSubmenu onValueChange={onValuesChange} />
  ),
  play: async ({ canvasElement }) => {
    await openPhaseSubmenu(canvasElement)

    const knowledge = await screen.findByRole('group', {
      name: 'Conhecimento',
    })
    await expect(
      within(knowledge)
        .getAllByRole('menuitemcheckbox')
        .map((item) => item.textContent),
    ).toEqual(['Petição inicial', 'Audiência'])
    await expect(
      within(screen.getByRole('group', { name: 'Recursal' })).getByRole(
        'menuitemcheckbox',
        { name: 'Apelação' },
      ),
    ).toBeVisible()
    await expect(
      screen
        .getByRole('menuitemcheckbox', { name: 'Triagem' })
        .closest('[role="group"]'),
    ).toBeNull()
    await closeMenus()
  },
}

export const CheckboxFilterClearResets: Story = {
  args: { onValuesChange: fn() },
  render: ({ onValuesChange }) => (
    <PhaseFilterSubmenu
      clearLabel="Todas as fases"
      defaultValue={['triage', 'appeal']}
      onValueChange={onValuesChange}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await openPhaseSubmenu(canvasElement)

    const clear = await screen.findByRole('menuitemcheckbox', {
      name: 'Todas as fases',
    })
    await expect(clear).toHaveAttribute('aria-checked', 'false')

    await userEvent.click(clear)
    await expect(args.onValuesChange).toHaveBeenCalledOnce()
    await expect(args.onValuesChange).toHaveBeenLastCalledWith([])
    await expect(clear).toHaveAttribute('aria-checked', 'true')
    await expect(
      screen.getByRole('menuitemcheckbox', { name: 'Triagem' }),
    ).toHaveAttribute('aria-checked', 'false')

    await userEvent.click(clear)
    await expect(args.onValuesChange).toHaveBeenCalledOnce()
    await expect(clear).toHaveAttribute('aria-checked', 'true')
    await closeMenus()
  },
}

export const CheckboxFilterHasNoClearWithoutLabel: Story = {
  args: { onValuesChange: fn() },
  render: ({ onValuesChange }) => (
    <PhaseFilterSubmenu onValueChange={onValuesChange} />
  ),
  play: async ({ canvasElement }) => {
    await openPhaseSubmenu(canvasElement)

    const triage = await screen.findByRole('menuitemcheckbox', {
      name: 'Triagem',
    })
    await expect(
      within(phaseSubmenuOf(triage))
        .getAllByRole('menuitemcheckbox')
        .map((item) => item.textContent),
    ).toEqual(['Triagem', 'Petição inicial', 'Audiência', 'Apelação'])
    await closeMenus()
  },
}

export const CheckboxFilterLoading: Story = {
  args: { onValuesChange: fn() },
  render: ({ onValuesChange }) => (
    <PhaseFilterSubmenu
      clearLabel="Todas as fases"
      loading
      onValueChange={onValuesChange}
    />
  ),
  play: async ({ canvasElement }) => {
    await openPhaseSubmenu(canvasElement)

    const clear = await screen.findByRole('menuitemcheckbox', {
      name: 'Todas as fases',
    })
    const submenu = phaseSubmenuOf(clear)
    await expect(submenu).toHaveAttribute('aria-busy', 'true')
    await expect(
      submenu.querySelectorAll('[data-slot="skeleton"]'),
    ).toHaveLength(3)
    await expect(within(submenu).getAllByRole('menuitemcheckbox')).toEqual([
      clear,
    ])
    await expect(within(submenu).queryByRole('group')).toBeNull()
    await closeMenus()
  },
}

const sortOptions = [
  ['fatal', 'Data fatal'],
  ['internal', 'Data interna'],
] as const

type DeadlineSort = (typeof sortOptions)[number][0]

function DeadlineSortSubmenu({
  onValueChange,
}: Readonly<{ onValueChange: (value: string) => void }>) {
  const [sort, setSort] = useState<DeadlineSort>('fatal')
  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings {...viewSettingsPtBr}>
          <ViewSettingsSection label="Ordenar">
            <SortRadioSubmenu
              icon={ArrowsDownUpIcon}
              label="Ordenação"
              onValueChange={(next) => {
                onValueChange(next)
                setSort(next)
              }}
              options={sortOptions}
              value={sort}
            />
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  )
}

const checkedSorts = (submenu: HTMLElement) =>
  within(submenu)
    .getAllByRole('menuitemradio')
    .filter((item) => item.getAttribute('aria-checked') === 'true')
    .map((item) => item.textContent)

export const SortSubmenuAlwaysHasAChoice: Story = {
  args: { onValueChange: fn() },
  render: ({ onValueChange }) => (
    <DeadlineSortSubmenu onValueChange={onValueChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Ordenação' }),
    )

    const internal = await screen.findByRole('menuitemradio', {
      name: 'Data interna',
    })
    const submenu = internal.closest('[role="menu"]') as HTMLElement
    await expect(within(submenu).getAllByRole('menuitemradio')).toHaveLength(2)
    await expect(checkedSorts(submenu)).toEqual(['Data fatal'])

    await userEvent.click(internal)
    await expect(args.onValueChange).toHaveBeenLastCalledWith('internal')
    await waitFor(() => expect(checkedSorts(submenu)).toEqual(['Data interna']))

    await userEvent.click(internal)
    await expect(checkedSorts(submenu)).toEqual(['Data interna'])
    await expect(args.onValueChange).not.toHaveBeenCalledWith('')
    await closeMenus()
  },
}

const modesOf = (count: number): ViewSettingsMode[] =>
  Array.from({ length: count }, (_, index) => ({
    icon: GridFourIcon,
    label: `Modo ${index + 1}`,
    value: `mode-${index + 1}`,
  }))

const popupWidths = [
  ['Sem modos', 0, 20],
  ['Dois modos', 2, 20],
  ['Três modos', 3, 20],
  ['Quatro modos', 4, 24],
] as const

export const ModeTabCallsOnModeChange: Story = {
  args: { onModeChange: fn() },
  render: ({ onModeChange }) => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings
          {...viewSettingsPtBr}
          mode="mode-1"
          modes={modesOf(2)}
          onClearFilters={() => undefined}
          onModeChange={onModeChange}
        >
          <ViewSettingsSection label="Seção">
            <MenuItem>Item</MenuItem>
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    )
    await expect(
      await screen.findByRole('menuitemradio', { name: 'Modo 1' }),
    ).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Modo 2' }))
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onModeChange).toHaveBeenCalledOnce()
    await expect(args.onModeChange).toHaveBeenLastCalledWith('mode-2')
  },
}

export const PopupWidthFollowsTheModes: Story = {
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={popupWidths.map(([label, count]) => (
        <ViewSettings
          {...viewSettingsPtBr}
          key={label}
          label={label}
          mode="mode-1"
          modes={modesOf(count)}
          onClearFilters={() => undefined}
        >
          <ViewSettingsSection label="Seção">
            <MenuItem>Item</MenuItem>
          </ViewSettingsSection>
        </ViewSettings>
      ))}
    />
  ),
  play: async ({ canvasElement }) => {
    const rootPx = Number.parseFloat(
      getComputedStyle(document.documentElement).fontSize,
    )

    for (const [label, , rem] of popupWidths) {
      await userEvent.click(
        within(canvasElement).getByRole('button', { name: label }),
      )
      const menu = await screen.findByRole('menu')
      await expect(menu.offsetWidth).toBe(rem * rootPx)
      await closeMenus()
    }
  },
}

function SettingsMenu(
  props: Readonly<
    Pick<
      ViewSettingsProps,
      | 'activeFilterCount'
      | 'onClearFilters'
      | 'onSavePreference'
      | 'savePreferenceDisabled'
    >
  >,
) {
  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings {...viewSettingsPtBr} {...props}>
          <ViewSettingsSection label="Seção">
            <MenuItem>Item</MenuItem>
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  )
}

const openSettings = async (canvasElement: HTMLElement, name = 'Exibição') => {
  await userEvent.click(within(canvasElement).getByRole('button', { name }))
  await screen.findByRole('menu')
}

export const ClearIsDisabledWithoutFilters: Story = {
  render: () => <SettingsMenu onClearFilters={() => undefined} />,
  play: async ({ canvasElement }) => {
    await openSettings(canvasElement)
    await expect(
      screen.getByRole('menuitem', { name: 'Limpar filtros' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await closeMenus()
  },
}

export const ClearCallsOnClearFilters: Story = {
  args: { onClearFilters: fn() },
  render: ({ onClearFilters }) => (
    <SettingsMenu activeFilterCount={2} onClearFilters={onClearFilters} />
  ),
  play: async ({ args, canvasElement }) => {
    await openSettings(canvasElement, 'Exibição (2)')
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'Limpar filtros' }),
    )
    await expect(args.onClearFilters).toHaveBeenCalledOnce()
    await expect(screen.getByRole('menu')).toBeVisible()
    await closeMenus()
  },
}

export const SaveIsAbsentWithoutHandler: Story = {
  render: () => <SettingsMenu onClearFilters={() => undefined} />,
  play: async ({ canvasElement }) => {
    await openSettings(canvasElement)
    await expect(
      screen.getByRole('menuitem', { name: 'Limpar filtros' }),
    ).toBeVisible()
    await expect(
      screen.queryByRole('menuitem', { name: 'Salvar preferência' }),
    ).toBeNull()
    await closeMenus()
  },
}

export const SaveIsDisabledByItsProp: Story = {
  render: () => (
    <SettingsMenu
      onClearFilters={() => undefined}
      onSavePreference={() => undefined}
      savePreferenceDisabled
    />
  ),
  play: async ({ canvasElement }) => {
    await openSettings(canvasElement)
    await expect(
      screen.getByRole('menuitem', { name: 'Salvar preferência' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await closeMenus()
  },
}

export const SaveCallsOnSavePreference: Story = {
  args: { onSavePreference: fn() },
  render: ({ onSavePreference }) => (
    <SettingsMenu
      onClearFilters={() => undefined}
      onSavePreference={onSavePreference}
    />
  ),
  play: async ({ args, canvasElement }) => {
    await openSettings(canvasElement)
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'Salvar preferência' }),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onSavePreference).toHaveBeenCalledOnce()
  },
}

interface ContextsBook {
  author: string
  genre: 'novel' | 'poetry'
  id: string
  title: string
}

interface ContextsAuthor {
  country: 'br' | 'pt'
  id: string
  name: string
}

const ContextsBooksView = defineCollection({
  columns: [
    { grow: true, id: 'title', size: 280 },
    { id: 'author', size: 220 },
  ],
  filters: { genre: { options: ['novel', 'poetry'] } },
  key: 'library-books',
  labels: {
    columns: { author: 'Autor', title: 'Título' },
    filters: { genre: 'Gênero' },
    options: { genre: { novel: 'Romance', poetry: 'Poesia' } },
  },
  layouts: { datatable: true },
  record: { key: 'id', label: 'title', type: collectionType<ContextsBook>() },
})

const ContextsAuthorsView = defineCollection({
  columns: [
    { grow: true, id: 'name', size: 280 },
    { id: 'country', size: 160 },
  ],
  filters: { country: { options: ['br', 'pt'] } },
  key: 'library-authors',
  labels: {
    columns: { country: 'País', name: 'Nome' },
    filters: { country: 'País' },
    options: { country: { br: 'Brasil', pt: 'Portugal' } },
  },
  layouts: { datatable: true },
  record: { key: 'id', label: 'name', type: collectionType<ContextsAuthor>() },
})

const ContextsLibraryViews = {
  authors: ContextsAuthorsView,
  books: ContextsBooksView,
}

type ContextsBookCellProps = Pick<
  CollectionCellProps<typeof ContextsBooksView>,
  'record'
>
type ContextsAuthorCellProps = Pick<
  CollectionCellProps<typeof ContextsAuthorsView>,
  'labels' | 'record'
>

const ContextsLibraryParts = {
  authors: defineCollectionParts(ContextsAuthorsView, {
    cells: {
      country: ({ labels, record }: ContextsAuthorCellProps) =>
        labels.options.country[record.country],
      name: ({ record }: ContextsAuthorCellProps) => record.name,
    },
  }),
  books: defineCollectionParts(ContextsBooksView, {
    cells: {
      author: ({ record }: ContextsBookCellProps) => record.author,
      title: ({ record }: ContextsBookCellProps) => record.title,
    },
  }),
}

type ContextsLibraryViews = typeof ContextsLibraryViews
type ContextsLibraryContext = keyof ContextsLibraryViews

type ContextsLibraryProps = {
  [K in ContextsLibraryContext]: { context: K } & Omit<
    CollectionProps<ContextsLibraryViews[K]>,
    'definition' | 'parts'
  >
}[ContextsLibraryContext]

function ContextsLibrary(props: ContextsLibraryProps) {
  switch (props.context) {
    case 'authors':
      return (
        <Collection
          locale="pt-BR"
          key="authors"
          {...props}
          definition={ContextsLibraryViews.authors}
          parts={ContextsLibraryParts.authors}
        />
      )
    case 'books':
      return (
        <Collection
          locale="pt-BR"
          key="books"
          {...props}
          definition={ContextsLibraryViews.books}
          parts={ContextsLibraryParts.books}
        />
      )
  }
}

const ContextsBooks: ContextsBook[] = [
  {
    author: 'Machado de Assis',
    genre: 'novel',
    id: 'b1',
    title: 'Dom Casmurro',
  },
  { author: 'Fernando Pessoa', genre: 'poetry', id: 'b2', title: 'Mensagem' },
  {
    author: 'Graciliano Ramos',
    genre: 'novel',
    id: 'b3',
    title: 'Vidas Secas',
  },
]

const ContextsAuthors: ContextsAuthor[] = [
  { country: 'br', id: 'a1', name: 'Machado de Assis' },
  { country: 'pt', id: 'a2', name: 'Fernando Pessoa' },
  { country: 'br', id: 'a3', name: 'Graciliano Ramos' },
]

type ContextsLibraryScreen = {
  [K in ContextsLibraryContext]: {
    context: K
    state: CollectionStateOf<ContextsLibraryViews[K]>
  }
}[ContextsLibraryContext]

const ContextsFirstScreens: {
  [K in ContextsLibraryContext]: Extract<ContextsLibraryScreen, { context: K }>
} = {
  authors: {
    context: 'authors',
    state: initialCollectionState(ContextsAuthorsView),
  },
  books: { context: 'books', state: initialCollectionState(ContextsBooksView) },
}

const ContextsIsLibraryContext = (
  value: unknown,
): value is ContextsLibraryContext => value === 'authors' || value === 'books'

interface ContextsContextPickerProps {
  context: ContextsLibraryContext
  onContextChange: (context: ContextsLibraryContext) => void
}

function ContextsContextPicker({
  context,
  onContextChange,
}: ContextsContextPickerProps) {
  return (
    <SegmentedControl
      aria-label="Biblioteca"
      render={
        <RadioGroupPrimitive
          onValueChange={(value) => {
            if (ContextsIsLibraryContext(value)) onContextChange(value)
          }}
          value={context}
        />
      }
    >
      <SegmentedControlItem render={<RadioPrimitive.Root value="books" />}>
        Livros
      </SegmentedControlItem>
      <SegmentedControlItem render={<RadioPrimitive.Root value="authors" />}>
        Autores
      </SegmentedControlItem>
    </SegmentedControl>
  )
}

interface ContextsLibraryPageProps {
  onScreenChange?: (next: ContextsLibraryScreen) => void
}

function ContextsLibraryPage({ onScreenChange }: ContextsLibraryPageProps) {
  const [screen, setScreen] = useState<ContextsLibraryScreen>(
    ContextsFirstScreens.books,
  )
  const change = (next: ContextsLibraryScreen) => {
    onScreenChange?.(next)
    setScreen(next)
  }
  return (
    <div className="flex flex-col gap-4">
      <ContextsContextPicker
        context={screen.context}
        onContextChange={(context) => change(ContextsFirstScreens[context])}
      />
      {screen.context === 'books' ? (
        <ContextsLibrary
          context="books"
          onStateChange={(state) => change({ context: 'books', state })}
          records={ContextsBooks}
          state={screen.state}
        />
      ) : (
        <ContextsLibrary
          context="authors"
          onStateChange={(state) => change({ context: 'authors', state })}
          records={ContextsAuthors}
          state={screen.state}
        />
      )}
    </div>
  )
}

function ContextsUncontrolledLibraryPage() {
  const [context, setContext] = useState<ContextsLibraryContext>('books')
  return (
    <div className="flex flex-col gap-4">
      <ContextsContextPicker context={context} onContextChange={setContext} />
      {context === 'books' ? (
        <ContextsLibrary context="books" records={ContextsBooks} />
      ) : (
        <ContextsLibrary context="authors" records={ContextsAuthors} />
      )}
    </div>
  )
}

export const ContextsDefault: Story = {
  render: () => <ContextsLibraryPage />,
}

const ContextsOnScreenChange = fn()

const ContextsLabels = ptBRVocabularyLabels

const ContextsStartsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const ContextsHeadersOf = (container: HTMLElement) =>
  within(within(container).getByRole('table'))
    .getAllByRole('columnheader')
    .map((header) => header.textContent)

const ContextsOpenDisplay = async (container: HTMLElement) => {
  await userEvent.click(
    within(container).getByRole('button', {
      name: ContextsStartsWith(ContextsLabels.viewSettings.display),
    }),
  )
  return within(await screen.findByRole('menu'))
}

export const ContextSwitch: Story = {
  render: () => <ContextsLibraryPage onScreenChange={ContextsOnScreenChange} />,
  play: async ({ canvasElement }) => {
    ContextsOnScreenChange.mockClear()
    const { columns: bookColumns, filters: bookFilters } =
      ContextsBooksView.labels
    const { columns, filters, options } = ContextsAuthorsView.labels
    await expect(ContextsHeadersOf(canvasElement)).toEqual([
      bookColumns.title,
      bookColumns.author,
    ])

    await userEvent.click(
      within(canvasElement).getByRole('radio', { name: 'Autores' }),
    )
    await waitFor(() =>
      expect(ContextsHeadersOf(canvasElement)).toEqual([
        columns.name,
        columns.country,
      ]),
    )
    await expect(ContextsOnScreenChange).toHaveBeenCalledTimes(1)
    await expect(ContextsOnScreenChange).toHaveBeenCalledWith({
      context: 'authors',
      state: initialCollectionState(ContextsAuthorsView),
    })

    const menu = await ContextsOpenDisplay(canvasElement)
    await expect(
      menu.queryByRole('menuitem', {
        name: ContextsStartsWith(bookFilters.genre),
      }),
    ).toBeNull()
    await userEvent.click(
      menu.getByRole('menuitem', { name: ContextsStartsWith(filters.country) }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemradio', {
        name: ContextsStartsWith(options.country.pt),
      }),
    )
    await expect(ContextsOnScreenChange).toHaveBeenCalledTimes(2)
    await expect(ContextsOnScreenChange).toHaveBeenLastCalledWith({
      context: 'authors',
      state: expect.objectContaining({ filters: { country: 'pt' } }),
    })
    await userEvent.keyboard('{Escape}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}

export const UncontrolledContextSwitch: Story = {
  render: () => <ContextsUncontrolledLibraryPage />,
  play: async ({ canvasElement }) => {
    const { columns } = ContextsAuthorsView.labels
    await userEvent.click(
      within(canvasElement).getByRole('radio', { name: 'Autores' }),
    )
    await waitFor(() =>
      expect(ContextsHeadersOf(canvasElement)).toEqual([
        columns.name,
        columns.country,
      ]),
    )
  },
}

interface ReorderRule {
  readonly id: string
  readonly name: string
  readonly team: string
}

const ReorderRulesView = defineCollection({
  columns: [
    { grow: true, id: 'name', size: 280 },
    { id: 'team', size: 180 },
  ],
  key: 'rules',
  labels: {
    columns: { name: 'Regra', team: 'Equipe' },
    sorts: { name: 'Regra' },
  },
  layouts: { datatable: true },
  record: { key: 'id', label: 'name', type: collectionType<ReorderRule>() },
  reorder: true,
  sorts: ['name'],
  texts: { title: 'Regras de roteamento' },
})

type ReorderRuleCellProps = CollectionCellProps<typeof ReorderRulesView>

function ReorderNameCell({ record }: ReorderRuleCellProps) {
  return <span className="truncate font-medium">{record.name}</span>
}

function ReorderTeamCell({ record }: ReorderRuleCellProps) {
  return <span className="truncate">{record.team}</span>
}

const ReorderRulesParts = defineCollectionParts(ReorderRulesView, {
  cells: { name: ReorderNameCell, team: ReorderTeamCell },
})

const ReorderInitialRules: readonly ReorderRule[] = [
  { id: 'r1', name: 'Clientes enterprise', team: 'Contas-chave' },
  { id: 'r2', name: 'Pedidos de reembolso', team: 'Financeiro' },
  { id: 'r3', name: 'Falhas de integração', team: 'Engenharia' },
  { id: 'r4', name: 'Demais solicitações', team: 'Atendimento' },
]

function ReorderMoved<T>(items: readonly T[], from: number, to: number): T[] {
  const next = [...items]
  const [item] = next.splice(from, 1)
  if (item !== undefined) next.splice(to, 0, item)
  return next
}

type ReorderRulesProps = CollectionProps<typeof ReorderRulesView>

function ReorderRules(
  props: Omit<ReorderRulesProps, 'definition' | 'parts' | 'records'>,
) {
  const [rules, setRules] = useState(ReorderInitialRules)
  const report = props.onAction
  return (
    <Collection
      locale="pt-BR"
      {...props}
      definition={ReorderRulesView}
      onAction={
        report &&
        ((action: CollectionAction<typeof ReorderRulesView>) => {
          report(action)
          if (action.type === 'reorder') {
            setRules((current) =>
              ReorderMoved(current, action.fromIndex, action.toIndex),
            )
          }
        })
      }
      parts={ReorderRulesParts}
      records={rules}
    />
  )
}

const ReorderLabels = ptBRVocabularyLabels.collection
const ReorderOnAction = fn()
const ReorderOnStateChange = fn()

const ReorderClearReports = () => {
  ReorderOnAction.mockClear()
  ReorderOnStateChange.mockClear()
}

const ReorderTableOf = (container: HTMLElement) =>
  within(container).getByRole('table', { name: ReorderRulesView.texts.title })

const ReorderHandleLabel = (name: string) =>
  ReorderLabels.reorderHandle.replace('{label}', name)

const ReorderHandles = (container: HTMLElement) =>
  within(ReorderTableOf(container)).getAllByRole('button', {
    name: new RegExp(`^${ReorderHandleLabel('')}`),
  })

const ReorderRuleNames = (container: HTMLElement) =>
  within(ReorderTableOf(container))
    .getAllByRole('row')
    .slice(1)
    .map(
      (row) =>
        ReorderInitialRules.find((rule) => row.textContent?.includes(rule.name))
          ?.name,
    )

const ReorderLiveRegionText = () =>
  [...document.querySelectorAll('[id^="dnd-kit-announcement"]')].at(-1)
    ?.textContent ?? ''

const ReorderFirstHandle = async (container: HTMLElement) => {
  const handle = await waitFor(() =>
    within(ReorderTableOf(container)).getByRole('button', {
      name: ReorderHandleLabel('Clientes enterprise'),
    }),
  )
  await waitFor(() => expect(handle).toBeEnabled())
  return handle
}

const ReorderRulesStory = metaComponent<CollectionStoryArgs>(ReorderRules)

export const ReorderDefault: Story = {
  render: (args) => <ReorderRulesStory {...args} />,
  args: { onAction: fn() },
}

export const KeyboardReportsOneReorder: Story = {
  render: (args) => <ReorderRulesStory {...args} />,
  args: { onAction: ReorderOnAction, onStateChange: ReorderOnStateChange },
  play: async ({ canvasElement }) => {
    ReorderClearReports()
    await expect(
      within(ReorderTableOf(canvasElement)).getByRole('columnheader', {
        name: ReorderLabels.reorderColumn,
      }),
    ).toBeInTheDocument()
    const handle = await ReorderFirstHandle(canvasElement)
    await waitFor(() => expect(handle).toHaveAttribute('aria-pressed', 'false'))
    handle.focus()
    await userEvent.keyboard(' ')
    await waitFor(() =>
      expect(ReorderLiveRegionText()).toBe(
        'Pegou Clientes enterprise na posição 1 de 4.',
      ),
    )
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard(' ')

    await waitFor(() => expect(ReorderOnAction).toHaveBeenCalledTimes(1))
    await expect(ReorderOnAction).toHaveBeenCalledWith({
      fromIndex: 0,
      id: 'r1',
      overId: 'r2',
      toIndex: 1,
      type: 'reorder',
    })
    await expect(ReorderOnStateChange).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(ReorderRuleNames(canvasElement)).toEqual([
        'Pedidos de reembolso',
        'Clientes enterprise',
        'Falhas de integração',
        'Demais solicitações',
      ]),
    )
    await expect(ReorderLiveRegionText()).toBe(
      'Soltou Clientes enterprise na posição 2 de 4.',
    )
  },
}

export const EscapeReportsNothing: Story = {
  render: (args) => <ReorderRulesStory {...args} />,
  args: { onAction: ReorderOnAction, onStateChange: ReorderOnStateChange },
  play: async ({ canvasElement }) => {
    ReorderClearReports()
    const handle = await ReorderFirstHandle(canvasElement)
    handle.focus()
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('{Escape}')

    await waitFor(() =>
      expect(ReorderLiveRegionText()).toBe(
        'Movimento de Clientes enterprise cancelado.',
      ),
    )
    await expect(ReorderOnAction).not.toHaveBeenCalled()
    await expect(ReorderOnStateChange).not.toHaveBeenCalled()
    await expect(ReorderRuleNames(canvasElement)[0]).toBe('Clientes enterprise')
  },
}

export const PointerDragReportsOneReorder: Story = {
  render: (args) => <ReorderRulesStory {...args} />,
  args: { onAction: ReorderOnAction, onStateChange: ReorderOnStateChange },
  play: async ({ canvasElement }) => {
    ReorderClearReports()
    const handle = await ReorderFirstHandle(canvasElement)
    const target = within(ReorderTableOf(canvasElement)).getByText(
      'Falhas de integração',
    )
    const from = handle.getBoundingClientRect()
    const to = target.getBoundingClientRect()
    const center = { x: from.x + from.width / 2, y: from.y + from.height / 2 }
    const over = { x: center.x, y: to.y + to.height / 2 }
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    await user.pointer({ coords: center, keys: '[MouseLeft>]', target: handle })
    await user.pointer({ coords: { x: center.x, y: center.y + 12 } })
    await sleep(100)
    await user.pointer({ coords: over })
    await sleep(200)
    await user.pointer({ coords: { x: over.x, y: over.y + 2 } })
    await sleep(200)
    await user.pointer({ keys: '[/MouseLeft]' })

    await waitFor(() => expect(ReorderOnAction).toHaveBeenCalledTimes(1))
    await expect(ReorderOnAction.mock.calls[0]?.[0]).toMatchObject({
      fromIndex: 0,
      id: 'r1',
      type: 'reorder',
    })
    await expect(ReorderOnStateChange).not.toHaveBeenCalled()
  },
}

export const SortedRecordsDisableTheHandles: Story = {
  render: (args) => <ReorderRulesStory {...args} />,
  args: {
    defaultState: { sort: { direction: 'asc', id: 'name' } },
    onAction: ReorderOnAction,
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(ReorderHandles(canvasElement)).toHaveLength(4))
    for (const handle of ReorderHandles(canvasElement)) {
      await expect(handle).toBeDisabled()
    }
  },
}

export const WithoutOnActionTheHandlesAreDisabled: Story = {
  render: (args) => <ReorderRulesStory {...args} />,
  args: { onAction: undefined },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(ReorderHandles(canvasElement)).toHaveLength(4))
    for (const handle of ReorderHandles(canvasElement)) {
      await expect(handle).toBeDisabled()
    }
  },
}

const KanbanSlotOwnerBoardView = defineCollection({
  ...boardView,
  events: { createIn: collectionType<string | null>() },
  groupings: {
    ...boardView.groupings,
    owner: {
      field: 'owner',
      options: ['Ana Lima', 'Marina Costa', 'Paulo Reis', 'Rui Matos'],
    },
  },
  labels: {
    ...boardView.labels,
    groupings: { area: 'Área', owner: 'Responsável' },
  },
})

type KanbanSlotOwnerBoardProps = CollectionProps<
  typeof KanbanSlotOwnerBoardView
>

function KanbanSlotEntryGroupCreate({
  group,
  report,
}: CollectionKanbanGroupProps<typeof KanbanSlotOwnerBoardView>) {
  return (
    <>
      <span className="text-muted-foreground text-xs tabular-nums">
        {group.records.filter((record) => !record.read).length} não lidas
      </span>
      <Button
        aria-label={`Nova entrada em ${group.label}`}
        onClick={() =>
          report({ event: 'createIn', payload: group.value, type: 'event' })
        }
        size="icon-sm"
        variant="ghost"
      >
        <PlusIcon aria-hidden="true" />
      </Button>
    </>
  )
}

const KanbanSlotOwnerBoardParts = defineCollectionParts(
  KanbanSlotOwnerBoardView,
  {
    cells: entryCells,
    icons: entriesParts.icons,
    records: { kanban: EntryKanbanCard, list: EntryRow },
    slots: { kanbanGroup: KanbanSlotEntryGroupCreate },
  },
)

function KanbanSlotOwnerBoard(
  props: Omit<KanbanSlotOwnerBoardProps, 'definition' | 'parts' | 'records'>,
) {
  const [records, setRecords] = useState<Entry[]>(entries)
  return (
    <Collection
      locale="pt-BR"
      catalogs={entryCatalogs}
      defaultState={{ layout: 'kanban' }}
      {...props}
      definition={KanbanSlotOwnerBoardView}
      onAction={(action) => {
        props.onAction?.(action)
        if (action.type !== 'move' || action.to === null) return
        const area = action.to as Entry['area']
        setRecords((current) =>
          current.map((entry) =>
            entry.id === action.id ? { ...entry, area } : entry,
          ),
        )
      }}
      parts={KanbanSlotOwnerBoardParts}
      records={records}
    />
  )
}

const KanbanSlotLabels = ptBRVocabularyLabels
const KanbanSlotOnAction = fn()
const KanbanSlotOnStateChange = fn()

const KanbanSlotClearReports = () => {
  KanbanSlotOnAction.mockClear()
  KanbanSlotOnStateChange.mockClear()
}

const KanbanSlotTitleOf = (id: string) =>
  entries.find((entry) => entry.id === id)?.title ?? id

const KanbanSlotStartsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const KanbanSlotColumnOf = (container: HTMLElement, name: string) =>
  within(within(container).getByRole('region', { name }))

const KanbanSlotDragHandleName = (id: string) =>
  `Mover ${KanbanSlotTitleOf(id)}`

const KanbanSlotDragOverlay = () => document.querySelector('[data-dnd-overlay]')

const KanbanSlotChooseGrouping = async (
  container: HTMLElement,
  grouping: string,
) => {
  await userEvent.click(
    within(container).getByRole('button', {
      name: KanbanSlotStartsWith(KanbanSlotLabels.viewSettings.display),
    }),
  )
  const menu = within(await screen.findByRole('menu'))
  await userEvent.click(
    menu.getByRole('menuitem', {
      name: KanbanSlotStartsWith(KanbanSlotLabels.viewSettings.groupBy),
    }),
  )
  await userEvent.click(
    await screen.findByRole('menuitemradio', {
      name: KanbanSlotStartsWith(grouping),
    }),
  )
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const KanbanSlotOwnerBoardStory =
  metaComponent<CollectionStoryArgs>(KanbanSlotOwnerBoard)

export const KanbanSlotDefault: Story = {
  render: (args) => <KanbanSlotOwnerBoardStory {...args} />,
}

export const GroupSlotReportsOnce: Story = {
  render: (args) => <KanbanSlotOwnerBoardStory {...args} />,
  args: {
    onAction: KanbanSlotOnAction,
    onStateChange: KanbanSlotOnStateChange,
  },
  play: async ({ canvasElement }) => {
    KanbanSlotClearReports()
    const legal = await waitFor(() =>
      KanbanSlotColumnOf(canvasElement, 'Jurídico'),
    )
    for (const area of ['Jurídico', 'Financeiro', 'Comercial']) {
      await expect(
        KanbanSlotColumnOf(canvasElement, area).getByRole('button', {
          name: `Nova entrada em ${area}`,
        }),
      ).toBeVisible()
    }
    await userEvent.click(
      legal.getByRole('button', { name: 'Nova entrada em Jurídico' }),
    )
    await expect(KanbanSlotOnAction).toHaveBeenCalledTimes(1)
    await expect(KanbanSlotOnAction).toHaveBeenCalledWith({
      event: 'createIn',
      payload: 'legal',
      type: 'event',
    })
    await expect(KanbanSlotOnStateChange).not.toHaveBeenCalled()
  },
}

export const NonMovableGrouping: Story = {
  render: (args) => <KanbanSlotOwnerBoardStory {...args} />,
  args: {
    onAction: KanbanSlotOnAction,
    onStateChange: KanbanSlotOnStateChange,
  },
  play: async ({ canvasElement }) => {
    KanbanSlotClearReports()
    const legal = await waitFor(() =>
      KanbanSlotColumnOf(canvasElement, 'Jurídico'),
    )
    // The drag handle shows on hover or focus only, so it is present, not visible.
    await expect(
      legal.getByRole('button', { name: KanbanSlotDragHandleName('e1') }),
    ).toBeInTheDocument()

    await KanbanSlotChooseGrouping(canvasElement, 'Responsável')
    await expect(KanbanSlotOnStateChange).toHaveBeenCalledTimes(1)
    await expect(KanbanSlotOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ groupBy: 'owner', layout: 'kanban' }),
      { groupBy: 'owner', type: 'groupBy' },
    )
    const marina = await waitFor(() =>
      KanbanSlotColumnOf(canvasElement, 'Marina Costa'),
    )
    await expect(marina.getByText(KanbanSlotTitleOf('e1'))).toBeVisible()
    await expect(
      within(canvasElement).queryAllByRole('button', { name: /^Mover / }),
    ).toHaveLength(0)
    await expect(
      marina.getByRole('button', { name: 'Nova entrada em Marina Costa' }),
    ).toBeVisible()

    await KanbanSlotChooseGrouping(canvasElement, 'Área')
    KanbanSlotClearReports()
    const legalAgain = await waitFor(() =>
      KanbanSlotColumnOf(canvasElement, 'Jurídico'),
    )
    legalAgain
      .getByRole('button', { name: KanbanSlotDragHandleName('e1') })
      .focus()
    await userEvent.keyboard('[Space]')
    await waitFor(() =>
      expect(KanbanSlotDragOverlay()).not.toBeEmptyDOMElement(),
    )
    await userEvent.keyboard('[ArrowRight]')
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(KanbanSlotDragOverlay()).toBeEmptyDOMElement())
    await expect(KanbanSlotOnAction).toHaveBeenCalledTimes(1)
    await expect(KanbanSlotOnAction).toHaveBeenCalledWith({
      groupBy: 'area',
      id: 'e1',
      to: 'finance',
      type: 'move',
    })
    await expect(KanbanSlotOnStateChange).not.toHaveBeenCalled()
  },
}

interface DataGridProduct {
  readonly category: string
  readonly id: string
  readonly name: string
  readonly price: number
  readonly sku: string
  readonly stock: number
}

type DataGridProductEditableField = 'stock'

interface DataGridProductRow extends DataGridProduct {
  readonly errors?: { readonly [F in DataGridProductEditableField]?: string }
  readonly saved: Pick<DataGridProduct, DataGridProductEditableField>
}

const DataGridProductsView = defineCollection({
  columns: [
    { grow: true, id: 'name', loading: 'title', size: 260 },
    { hideable: true, id: 'category', size: 160 },
    { align: 'end', hideable: true, id: 'price', size: 140 },
    { align: 'end', id: 'stock', loading: 'control', size: 160 },
  ],
  density: true,
  edits: ['stock'],
  key: 'products',
  labels: {
    columns: {
      category: 'Categoria',
      name: 'Produto',
      price: 'Preço',
      stock: 'Estoque',
    },
  },
  layouts: { datagrid: true, datatable: true },
  record: {
    key: 'id',
    label: 'name',
    type: collectionType<DataGridProductRow>(),
  },
  selection: true,
  texts: { title: 'Estoque' },
})

type DataGridProductCellProps = CollectionCellProps<typeof DataGridProductsView>

function DataGridNameCell({ record }: DataGridProductCellProps) {
  return (
    <span className="grid min-w-0 gap-0.5">
      <span className="truncate font-medium">{record.name}</span>
      <span className="truncate font-mono text-muted-foreground">
        {record.sku}
      </span>
    </span>
  )
}

function DataGridCategoryCell({ record }: DataGridProductCellProps) {
  return <span className="truncate">{record.category}</span>
}

function DataGridPriceCell({ locale, record }: DataGridProductCellProps) {
  return (
    <span className="tabular-nums">
      {new Intl.NumberFormat(locale, {
        currency: 'BRL',
        style: 'currency',
      }).format(record.price)}
    </span>
  )
}

function DataGridStockCell({
  labels,
  record,
  report,
}: DataGridProductCellProps) {
  return (
    <div
      className="w-full"
      data-changed={record.stock === record.saved.stock ? undefined : ''}
    >
      <EditableInputCell
        cellSelector='[data-slot="table-cell"], [data-slot="data-grid-cell"]'
        columnId="stock"
        meta={{
          getCellError: () => record.errors?.stock,
          label: labels.columns.stock,
          validate: (text) =>
            /^-?\d+$/.test(text.trim()) ? undefined : 'Use um número inteiro.',
        }}
        numeric
        onValueChange={({ value }) =>
          report({
            field: 'stock',
            id: record.id,
            type: 'edit',
            value: Number(value),
          })
        }
        row={{ id: record.id, index: 0, original: record }}
        slot="product-stock-cell"
        triggerAttribute="data-product-stock-trigger"
        value={String(record.stock)}
      />
    </div>
  )
}

const DataGridProductsParts = defineCollectionParts(DataGridProductsView, {
  cells: {
    category: DataGridCategoryCell,
    name: DataGridNameCell,
    price: DataGridPriceCell,
    stock: DataGridStockCell,
  },
})

const DataGridProductRows: readonly DataGridProduct[] = [
  {
    category: 'Vestuário',
    id: 'p1',
    name: 'Camiseta básica',
    price: 59.9,
    sku: 'VES-001',
    stock: 42,
  },
  {
    category: 'Casa',
    id: 'p2',
    name: 'Caneca de cerâmica',
    price: 39.5,
    sku: 'CAS-014',
    stock: 8,
  },
  {
    category: 'Escritório',
    id: 'p3',
    name: 'Caderno pautado',
    price: 24,
    sku: 'ESC-102',
    stock: 120,
  },
  {
    category: 'Casa',
    id: 'p4',
    name: 'Vela aromática',
    price: 72.9,
    sku: 'CAS-031',
    stock: 0,
  },
  {
    category: 'Vestuário',
    id: 'p5',
    name: 'Meia de algodão',
    price: 19.9,
    sku: 'VES-044',
    stock: 3,
  },
]

const DataGridNegativeStock = 'O estoque não pode ser negativo.'

type DataGridProductsProps = CollectionProps<typeof DataGridProductsView>

function DataGridProducts(
  props: Omit<DataGridProductsProps, 'definition' | 'parts' | 'records'>,
) {
  const [drafts, setDrafts] = useState<Readonly<Record<string, number>>>({})
  const [errors, setErrors] = useState<Readonly<Record<string, string>>>({})
  const records = useMemo(
    () =>
      DataGridProductRows.map((product): DataGridProductRow => ({
        ...product,
        errors:
          errors[product.id] === undefined
            ? undefined
            : { stock: errors[product.id] },
        saved: { stock: product.stock },
        stock: drafts[product.id] ?? product.stock,
      })),
    [drafts, errors],
  )
  return (
    <Collection
      locale="pt-BR"
      defaultState={{ layout: 'datagrid' }}
      {...props}
      definition={DataGridProductsView}
      onAction={(action) => {
        props.onAction?.(action)
        if (action.type !== 'edit') return
        const { [action.id]: _cleared, ...otherErrors } = errors
        if (action.value < 0) {
          setErrors({ ...otherErrors, [action.id]: DataGridNegativeStock })
          return
        }
        setErrors(otherErrors)
        setDrafts({ ...drafts, [action.id]: action.value })
      }}
      parts={DataGridProductsParts}
      records={records}
    />
  )
}

const DataGridLabels = ptBRVocabularyLabels
const DataGridOnAction = fn()
const DataGridOnStateChange = fn()

const DataGridClearReports = () => {
  DataGridOnAction.mockClear()
  DataGridOnStateChange.mockClear()
}

const DataGridStartsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const DataGridGridOf = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('grid', {
      name: DataGridProductsView.texts.title,
    }),
  )

const DataGridOpenDisplay = async (container: HTMLElement) => {
  await userEvent.click(
    within(container).getByRole('button', {
      name: DataGridStartsWith(DataGridLabels.viewSettings.display),
    }),
  )
  return within(await screen.findByRole('menu'))
}

const DataGridCloseMenus = async () => {
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const DataGridStockCellOf = (grid: HTMLElement, id: string) => {
  const name =
    DataGridProductRows.find((product) => product.id === id)?.name ?? id
  const cell = within(grid)
    .getAllByRole('row')
    .find((row) => within(row).queryByText(name) !== null)
    ?.querySelector<HTMLElement>('[data-column-id="stock"]')
  if (!cell) throw new globalThis.Error(`The grid has no stock cell for ${id}.`)
  return cell
}

const DataGridEditStock = async (
  grid: HTMLElement,
  id: string,
  text: string,
) => {
  const cell = within(DataGridStockCellOf(grid, id))
  await userEvent.click(
    cell.getByRole('button', {
      name: DataGridStartsWith(DataGridProductsView.labels.columns.stock),
    }),
  )
  const input = cell.getByRole('textbox', {
    name: DataGridProductsView.labels.columns.stock,
  })
  await userEvent.clear(input)
  await userEvent.type(input, text)
  return input
}

const DataGridProductsStory =
  metaComponent<CollectionStoryArgs>(DataGridProducts)

export const DataGridEditDefault: Story = {
  render: (args) => <DataGridProductsStory {...args} />,
}

export const DensityReportsOnce: Story = {
  render: (args) => <DataGridProductsStory {...args} />,
  args: { onAction: DataGridOnAction, onStateChange: DataGridOnStateChange },
  play: async ({ canvasElement }) => {
    DataGridClearReports()
    const grid = await DataGridGridOf(canvasElement)
    await expect(grid).toHaveAttribute('data-density', 'medium')
    const menu = await DataGridOpenDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: DataGridStartsWith(DataGridLabels.viewSettings.density),
      }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemradio', {
        name: DataGridStartsWith(DataGridLabels.viewDensity.compact),
      }),
    )
    await DataGridCloseMenus()
    await expect(DataGridOnStateChange).toHaveBeenCalledTimes(1)
    await expect(DataGridOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ density: 'compact', layout: 'datagrid' }),
      { density: 'compact', type: 'density' },
    )
    await expect(DataGridOnAction).not.toHaveBeenCalled()
    await waitFor(() => expect(grid).toHaveAttribute('data-density', 'compact'))
  },
}

export const HiddenColumnReportsOnce: Story = {
  render: (args) => <DataGridProductsStory {...args} />,
  args: { onAction: DataGridOnAction, onStateChange: DataGridOnStateChange },
  play: async ({ canvasElement }) => {
    DataGridClearReports()
    const grid = within(await DataGridGridOf(canvasElement))
    await expect(
      grid.getByRole('columnheader', {
        name: DataGridProductsView.labels.columns.category,
      }),
    ).toBeVisible()
    const menu = await DataGridOpenDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitemcheckbox', {
        name: DataGridProductsView.labels.columns.category,
      }),
    )
    await DataGridCloseMenus()
    await expect(DataGridOnStateChange).toHaveBeenCalledTimes(1)
    await expect(DataGridOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        visibleColumns: ['name', 'price', 'stock'],
      }),
      { type: 'visibleColumns', visibleColumns: ['name', 'stock', 'price'] },
    )
    await expect(DataGridOnAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(
        grid.queryByRole('columnheader', {
          name: DataGridProductsView.labels.columns.category,
        }),
      ).toBeNull(),
    )
  },
}

export const EditReportsTheDraft: Story = {
  render: (args) => <DataGridProductsStory {...args} />,
  args: { onAction: DataGridOnAction, onStateChange: DataGridOnStateChange },
  play: async ({ canvasElement }) => {
    DataGridClearReports()
    const grid = await DataGridGridOf(canvasElement)
    await DataGridEditStock(grid, 'p2', '12')
    await userEvent.keyboard('{Enter}')
    await expect(DataGridOnAction).toHaveBeenCalledTimes(1)
    await expect(DataGridOnAction).toHaveBeenCalledWith({
      field: 'stock',
      id: 'p2',
      type: 'edit',
      value: 12,
    })
    await expect(DataGridOnStateChange).not.toHaveBeenCalled()
    const cell = DataGridStockCellOf(grid, 'p2')
    await waitFor(() => expect(within(cell).getByText('12')).toBeVisible())
    await expect(cell.querySelector('[data-changed]')).not.toBeNull()
  },
}

export const FailedEditShowsTheError: Story = {
  render: (args) => <DataGridProductsStory {...args} />,
  args: { onAction: DataGridOnAction, onStateChange: DataGridOnStateChange },
  play: async ({ canvasElement }) => {
    DataGridClearReports()
    const grid = await DataGridGridOf(canvasElement)
    const input = await DataGridEditStock(grid, 'p5', 'três')
    await userEvent.keyboard('{Enter}')
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(
      within(DataGridStockCellOf(grid, 'p5')).getByText(
        'Use um número inteiro.',
      ),
    ).toBeVisible()
    await expect(DataGridOnAction).not.toHaveBeenCalled()

    await userEvent.clear(input)
    await userEvent.type(input, '-2')
    await userEvent.keyboard('{Enter}')
    await expect(DataGridOnAction).toHaveBeenCalledTimes(1)
    await expect(DataGridOnAction).toHaveBeenCalledWith({
      field: 'stock',
      id: 'p5',
      type: 'edit',
      value: -2,
    })
    await expect(DataGridOnStateChange).not.toHaveBeenCalled()
    const cell = DataGridStockCellOf(grid, 'p5')
    await waitFor(() =>
      expect(within(cell).getByText(DataGridNegativeStock)).toBeVisible(),
    )
    await expect(cell).toHaveAttribute('data-invalid')
    await expect(
      within(cell).getByRole('button', {
        name: DataGridStartsWith(DataGridProductsView.labels.columns.stock),
      }),
    ).toHaveAttribute('aria-invalid', 'true')
    await expect(within(cell).getByText('3')).toBeVisible()
    await expect(cell.querySelector('[data-changed]')).toBeNull()
  },
}

interface PageSizeMember {
  readonly id: string
  readonly name: string
  readonly role: string
}

const PageSizeMembersView = defineCollection({
  columns: [
    { grow: true, id: 'name', size: 260 },
    { id: 'role', size: 200 },
  ],
  density: true,
  key: 'members',
  labels: { columns: { name: 'Pessoa', role: 'Cargo' } },
  layouts: { datatable: true },
  pageSizes: [10, 20, 50],
  pagination: true,
  record: { key: 'id', label: 'name', type: collectionType<PageSizeMember>() },
  savePreference: true,
  texts: { title: 'Equipe' },
})

type PageSizeMemberCellProps = CollectionCellProps<typeof PageSizeMembersView>

function PageSizeNameCell({ record }: PageSizeMemberCellProps) {
  return <span className="truncate font-medium">{record.name}</span>
}

function PageSizeRoleCell({ record }: PageSizeMemberCellProps) {
  return <span className="truncate">{record.role}</span>
}

const PageSizeMembersParts = defineCollectionParts(PageSizeMembersView, {
  cells: { name: PageSizeNameCell, role: PageSizeRoleCell },
})

const PageSizeRoles = ['Design', 'Engenharia', 'Produto'] as const

const PageSizeMemberRows: readonly PageSizeMember[] = Array.from(
  { length: 45 },
  (_, index) => ({
    id: `m${index + 1}`,
    name: `Pessoa ${String(index + 1).padStart(2, '0')}`,
    role: PageSizeRoles[index % PageSizeRoles.length] ?? 'Design',
  }),
)

type PageSizeMembersState = CollectionStateOf<typeof PageSizeMembersView>
type PageSizeMembersProps = CollectionProps<typeof PageSizeMembersView>

function PageSizeMembers({
  defaultState,
  onStateChange,
  ...props
}: Omit<
  PageSizeMembersProps,
  'definition' | 'pageCount' | 'parts' | 'records' | 'state' | 'total'
>) {
  const [state, setState] = useState<PageSizeMembersState>(() => ({
    ...initialCollectionState(PageSizeMembersView),
    ...defaultState,
  }))
  const first = (state.page - 1) * state.pageSize
  const records = useMemo(
    () => PageSizeMemberRows.slice(first, first + state.pageSize),
    [first, state.pageSize],
  )
  return (
    <Collection
      locale="pt-BR"
      {...props}
      definition={PageSizeMembersView}
      onStateChange={(next, change) => {
        setState(next)
        onStateChange?.(next, change)
      }}
      pageCount={Math.ceil(PageSizeMemberRows.length / state.pageSize)}
      parts={PageSizeMembersParts}
      records={records}
      state={state}
      total={PageSizeMemberRows.length}
    />
  )
}

const PageSizeLabels = ptBRVocabularyLabels
const PageSizeOnAction = fn()
const PageSizeOnStateChange = fn()

const PageSizeClearReports = () => {
  PageSizeOnAction.mockClear()
  PageSizeOnStateChange.mockClear()
}

const PageSizeStartsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const PageSizeTableOf = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('table', {
      name: PageSizeMembersView.texts.title,
    }),
  )

const PageSizeRecordRowsOf = (table: HTMLElement) =>
  within(table).getAllByRole('row').slice(1)

const PageSizeChoosePageSize = async (container: HTMLElement, size: number) => {
  await userEvent.click(
    within(container).getByRole('combobox', {
      name: PageSizeLabels.collection.pageSize,
    }),
  )
  await userEvent.click(
    await screen.findByRole('option', { name: String(size) }),
  )
}

const PageSizeCloseMenus = async () => {
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const PageSizeOpenDisplay = async (container: HTMLElement) => {
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  await userEvent.click(
    within(container).getByRole('button', {
      name: PageSizeStartsWith(PageSizeLabels.viewSettings.display),
    }),
  )
  return within(await screen.findByRole('menu'))
}

const PageSizeMembersStory = metaComponent<CollectionStoryArgs>(PageSizeMembers)

export const PageSizeDefault: Story = {
  render: (args) => <PageSizeMembersStory {...args} />,
}

export const ChoosingRowsPerPageReportsOneChange: Story = {
  render: (args) => <PageSizeMembersStory {...args} />,
  args: {
    defaultState: { page: 3 },
    onAction: PageSizeOnAction,
    onStateChange: PageSizeOnStateChange,
  },
  play: async ({ canvasElement }) => {
    PageSizeClearReports()
    const canvas = within(canvasElement)
    const table = await PageSizeTableOf(canvasElement)
    await expect(PageSizeRecordRowsOf(table)).toHaveLength(10)
    await expect(canvas.getByText('21–30 de 45')).toBeVisible()

    await PageSizeChoosePageSize(canvasElement, 20)

    await expect(PageSizeOnStateChange).toHaveBeenCalledTimes(1)
    await expect(PageSizeOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, pageSize: 20 }),
      { pageSize: 20, type: 'pageSize' },
    )
    await expect(PageSizeOnAction).not.toHaveBeenCalled()
    await waitFor(() => expect(PageSizeRecordRowsOf(table)).toHaveLength(20))
    await expect(canvas.getByText('1–20 de 45')).toBeVisible()
    await expect(canvas.getByText('1 / 3')).toBeVisible()
  },
}

export const SaveAndResetCountThePageSize: Story = {
  render: (args) => <PageSizeMembersStory {...args} />,
  args: { onAction: PageSizeOnAction, onStateChange: PageSizeOnStateChange },
  play: async ({ canvasElement }) => {
    PageSizeClearReports()
    const table = await PageSizeTableOf(canvasElement)
    let menu = await PageSizeOpenDisplay(canvasElement)
    await expect(
      menu.getByRole('menuitem', { name: PageSizeLabels.viewSettings.reset }),
    ).toHaveAttribute('aria-disabled', 'true')
    await PageSizeCloseMenus()

    await PageSizeChoosePageSize(canvasElement, 50)
    await waitFor(() => expect(PageSizeRecordRowsOf(table)).toHaveLength(45))
    PageSizeClearReports()

    menu = await PageSizeOpenDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: PageSizeLabels.viewSettings.savePreference,
      }),
    )
    await expect(PageSizeOnAction).toHaveBeenCalledTimes(1)
    await expect(PageSizeOnAction).toHaveBeenCalledWith({
      state: expect.objectContaining({ pageSize: 50 }),
      type: 'savePreference',
    })
    await expect(PageSizeOnStateChange).not.toHaveBeenCalled()
    await PageSizeCloseMenus()

    PageSizeClearReports()
    menu = await PageSizeOpenDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', { name: PageSizeLabels.viewSettings.reset }),
    )
    await expect(PageSizeOnStateChange).toHaveBeenCalledTimes(1)
    await expect(PageSizeOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, pageSize: 10 }),
      { type: 'resetSettings' },
    )
    await expect(PageSizeOnAction).not.toHaveBeenCalled()
    await PageSizeCloseMenus()
    await waitFor(() => expect(PageSizeRecordRowsOf(table)).toHaveLength(10))
  },
}

interface TableGroupAccount {
  readonly arr: number
  readonly id: string
  readonly name: string
  readonly owner: string
  readonly region: 'north' | 'south'
}

const TableGroupAccountsView = defineCollection({
  columns: [
    { grow: true, id: 'name', size: 240 },
    { id: 'owner', size: 180 },
    { align: 'end', id: 'arr', size: 160 },
  ],
  defaults: { groupBy: 'region' },
  groupings: { region: { field: 'region', options: 'regions' } },
  key: 'accounts',
  labels: {
    columns: { arr: 'ARR', name: 'Conta', owner: 'Responsável' },
    groupings: { region: 'Região' },
  },
  layouts: { datagrid: true, datatable: true },
  record: {
    key: 'id',
    label: 'name',
    type: collectionType<TableGroupAccount>(),
  },
  texts: { title: 'Contas por região' },
})

type TableGroupAccountCellProps = CollectionCellProps<
  typeof TableGroupAccountsView
>

const TableGroupMoneyOf = (locale: string, value: number) =>
  new Intl.NumberFormat(locale, {
    currency: 'BRL',
    maximumFractionDigits: 0,
    style: 'currency',
  }).format(value)

function TableGroupNameCell({ record }: TableGroupAccountCellProps) {
  return <span className="truncate font-medium">{record.name}</span>
}

function TableGroupOwnerCell({ record }: TableGroupAccountCellProps) {
  return <span className="truncate">{record.owner}</span>
}

function TableGroupArrCell({ locale, record }: TableGroupAccountCellProps) {
  return (
    <span className="tabular-nums">
      {TableGroupMoneyOf(locale, record.arr)}
    </span>
  )
}

function TableGroupRegionSubtotal({
  column,
  group,
  locale,
}: CollectionTableGroupProps<typeof TableGroupAccountsView>) {
  if (column === 'owner') {
    return (
      <span className="truncate font-normal text-muted-foreground">
        {[...new Set(group.records.map((record) => record.owner))].join(', ')}
      </span>
    )
  }
  if (column !== 'arr') return null
  const total = group.records.reduce((sum, record) => sum + record.arr, 0)
  return (
    <span
      className="font-semibold tabular-nums"
      data-group-value={group.value}
      data-subtotal="arr"
    >
      {TableGroupMoneyOf(locale, total)}
    </span>
  )
}

const TableGroupAccountsParts = defineCollectionParts(TableGroupAccountsView, {
  cells: {
    arr: TableGroupArrCell,
    name: TableGroupNameCell,
    owner: TableGroupOwnerCell,
  },
  slots: { tableGroup: TableGroupRegionSubtotal },
})

const TableGroupRegions = [
  { id: 'south', label: 'Sul' },
  { id: 'north', label: 'Norte' },
] as const

const TableGroupAccountRows: readonly TableGroupAccount[] = [
  {
    arr: 120_000,
    id: 'a1',
    name: 'Atlas Saúde',
    owner: 'Bruna',
    region: 'south',
  },
  {
    arr: 80_000,
    id: 'a2',
    name: 'Pampa Agro',
    owner: 'Bruna',
    region: 'south',
  },
  {
    arr: 45_500,
    id: 'a3',
    name: 'Serra Têxtil',
    owner: 'Caio',
    region: 'south',
  },
  {
    arr: 210_000,
    id: 'a4',
    name: 'Amazônia Log',
    owner: 'Davi',
    region: 'north',
  },
  {
    arr: 64_000,
    id: 'a5',
    name: 'Rio Negro Pesca',
    owner: 'Davi',
    region: 'north',
  },
]

type TableGroupAccountsProps = CollectionProps<typeof TableGroupAccountsView>

function TableGroupAccounts(
  props: Omit<
    TableGroupAccountsProps,
    'catalogs' | 'definition' | 'parts' | 'records'
  >,
) {
  return (
    <Collection
      locale="pt-BR"
      {...props}
      catalogs={{ regions: TableGroupRegions }}
      definition={TableGroupAccountsView}
      parts={TableGroupAccountsParts}
      records={TableGroupAccountRows}
    />
  )
}

const TableGroupOnAction = fn()
const TableGroupOnStateChange = fn()

const TableGroupClearReports = () => {
  TableGroupOnAction.mockClear()
  TableGroupOnStateChange.mockClear()
}

const TableGroupGroupRowOf = (container: HTMLElement, label: string) =>
  waitFor(() => {
    const row = Array.from(
      container.querySelectorAll<HTMLElement>(
        '[data-slot="data-table-group-row"], [data-slot="data-grid-group-row"]',
      ),
    ).find((candidate) => candidate.textContent?.includes(label))
    if (row === undefined) throw new Error(`no group row for ${label}`)
    return row
  })

const TableGroupGroupCellOf = (row: HTMLElement, column: string) => {
  const cell = row.querySelector<HTMLElement>(`[data-column-id="${column}"]`)
  if (cell === null) throw new Error(`no group cell for ${column}`)
  return cell
}

const TableGroupShownMoney = (value: number) =>
  TableGroupMoneyOf('pt-BR', value).replace(/\s/g, ' ')

const [{ label: south }, { label: north }] = TableGroupRegions

const TableGroupAccountsStory =
  metaComponent<CollectionStoryArgs>(TableGroupAccounts)

export const TableGroupDefault: Story = {
  render: (args) => <TableGroupAccountsStory {...args} />,
}

export const TableGroupDataGrid: Story = {
  render: (args) => <TableGroupAccountsStory {...args} />,
  args: { defaultState: { layout: 'datagrid' } },
}

export const GroupRowShowsSubtotals: Story = {
  render: (args) => <TableGroupAccountsStory {...args} />,
  args: {
    onAction: TableGroupOnAction,
    onStateChange: TableGroupOnStateChange,
  },
  play: async ({ canvasElement }) => {
    TableGroupClearReports()
    const southRow = await TableGroupGroupRowOf(canvasElement, south)
    await expect(TableGroupGroupCellOf(southRow, 'arr')).toHaveTextContent(
      TableGroupShownMoney(245_500),
    )
    await expect(
      within(TableGroupGroupCellOf(southRow, 'arr')).getByText(
        TableGroupShownMoney(245_500),
      ),
    ).toHaveAttribute('data-group-value', 'south')
    await expect(TableGroupGroupCellOf(southRow, 'owner')).toHaveTextContent(
      'Bruna, Caio',
    )
    await expect(TableGroupGroupCellOf(southRow, 'name')).toHaveTextContent(
      south,
    )

    const northRow = await TableGroupGroupRowOf(canvasElement, north)
    await expect(TableGroupGroupCellOf(northRow, 'arr')).toHaveTextContent(
      TableGroupShownMoney(274_000),
    )
    await expect(TableGroupGroupCellOf(northRow, 'owner')).toHaveTextContent(
      'Davi',
    )
    await expect(TableGroupOnStateChange).not.toHaveBeenCalled()
    await expect(TableGroupOnAction).not.toHaveBeenCalled()
  },
}

export const GroupRowShowsSubtotalsInTheDataGrid: Story = {
  render: (args) => <TableGroupAccountsStory {...args} />,
  args: {
    defaultState: { layout: 'datagrid' },
    onAction: TableGroupOnAction,
    onStateChange: TableGroupOnStateChange,
  },
  play: async ({ canvasElement }) => {
    TableGroupClearReports()
    const grid = await waitFor(() =>
      within(canvasElement).getByRole('grid', {
        name: TableGroupAccountsView.texts.title,
      }),
    )
    const southRow = await TableGroupGroupRowOf(grid, south)
    await expect(TableGroupGroupCellOf(southRow, 'arr')).toHaveTextContent(
      TableGroupShownMoney(245_500),
    )
    await expect(TableGroupGroupCellOf(southRow, 'owner')).toHaveTextContent(
      'Bruna, Caio',
    )
    await userEvent.click(
      within(southRow).getByRole('button', {
        name: ptBRVocabularyLabels.collection.collapseGroup.replace(
          '{group}',
          south,
        ),
      }),
    )
    await expect(TableGroupOnStateChange).toHaveBeenCalledTimes(1)
    await expect(TableGroupOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ collapsedGroupIds: ['south'] }),
      { collapsed: true, groupId: 'south', type: 'collapseGroup' },
    )
    await expect(
      TableGroupGroupCellOf(await TableGroupGroupRowOf(grid, south), 'arr'),
    ).toHaveTextContent(TableGroupShownMoney(245_500))
    await expect(TableGroupOnAction).not.toHaveBeenCalled()
  },
}

type ScreenEntriesViewProps = CollectionProps<typeof entriesView>

export const SavedViews: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },

    defaultState: { savedViewId: 'legal-open' },
    savedViewModified: true,
    savedViews: savedEntryViews,
  },
}

export const Grouped: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    defaultState: { groupBy: 'area' },
    records: groupedEntries,
  },
}

const ScreenLayoutsProps = {
  catalogs: entryCatalogs,
  counts: entryCounts,
  records: entries,
}

type ScreenBoardViewProps = CollectionProps<typeof boardView>

function ScreenMovingBoard(
  props: Omit<ScreenBoardViewProps, 'definition' | 'parts' | 'records'>,
) {
  const [records, setRecords] = useState<Entry[]>(entries)
  return (
    <Collection
      locale="pt-BR"
      catalogs={entryCatalogs}
      {...props}
      definition={boardView}
      onAction={(action) => {
        props.onAction?.(action)
        if (action.type !== 'move' || action.to === null) return
        const area = action.to as Entry['area']
        setRecords((current) =>
          current.map((entry) =>
            entry.id === action.id ? { ...entry, area } : entry,
          ),
        )
      }}
      parts={boardParts}
      records={records}
    />
  )
}

export const GroupedList: Story = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  render: () => (
    <Collection
      locale="pt-BR"
      catalogs={entryCatalogs}
      defaultState={{ groupBy: 'area', layout: 'list' }}
      definition={boardView}
      parts={boardParts}
      records={entries}
    />
  ),
}

type ScreenScheduleViewProps = CollectionProps<
  typeof scheduleView,
  ScheduleOptions
>

const ScreenScheduleTimeZone = 'America/Sao_Paulo'
const ScreenDecemberDay = (day: number): CalendarDate => ({
  day,
  month: 12,
  year: 2026,
})
const ScreenDayStart = (date: CalendarDate) =>
  fromZonedDateTime({ date, minutes: 0 }, ScreenScheduleTimeZone)
const ScreenScheduleAnchor = fromZonedDateTime(
  { date: ScreenDecemberDay(15), minutes: 720 },
  ScreenScheduleTimeZone,
)
const ScreenScheduleOf = (entry: Entry): CalendarRecordSchedule | null =>
  entry.due === null
    ? null
    : { end: null, isAllDay: true, start: ScreenDayStart(entry.due) }

function ScreenReschedulingCalendar(
  props: Omit<
    ScreenScheduleViewProps,
    'calendar' | 'definition' | 'parts' | 'records'
  >,
) {
  const [records, setRecords] = useState<Entry[]>(entries)
  const [period, setPeriod] = useState<CalendarViewMode>('month')
  return (
    <div className="flex h-[40rem] flex-col">
      <Collection
        locale="pt-BR"
        catalogs={entryCatalogs}
        timeZone={ScreenScheduleTimeZone}
        {...props}
        calendar={{
          anchor: ScreenScheduleAnchor,
          getRecordSchedule: ScreenScheduleOf,
          mode: period,
          now: ScreenScheduleAnchor,
        }}
        definition={scheduleView}
        onAction={(action) => {
          props.onAction?.(action)
          if (action.type !== 'event') return
          const { recordKey, start } = action.payload
          const due = toZonedDateTime(start, ScreenScheduleTimeZone).date
          setRecords((current) =>
            current.map((entry) =>
              entry.id === recordKey ? { ...entry, due } : entry,
            ),
          )
        }}
        parts={{
          ...scheduleParts,
          options: { onPeriodChange: setPeriod, period },
        }}
        records={records}
      />
    </div>
  )
}

export const CalendarToolbarSlots: Story = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  render: () => (
    <ScreenReschedulingCalendar
      locale="pt-BR"
      defaultState={{ layout: 'calendar' }}
    />
  ),
  play: async ({ canvasElement }) => {
    const groups = Array.from(
      canvasElement.querySelector('[role="toolbar"]')?.children ?? [],
    ) as HTMLElement[]
    await expect(groups).toHaveLength(3)
    const [left, center, right] = groups as [
      HTMLElement,
      HTMLElement,
      HTMLElement,
    ]

    await expect(left).toHaveTextContent('Mês')
    await expect(within(left).queryByRole('group')).toBeNull()
    await expect(
      within(center).getByRole('group', { name: 'Período' }),
    ).toBeInTheDocument()
    await expect(
      within(right).getByRole('button', { name: 'Exibição' }),
    ).toBeInTheDocument()

    await userEvent.click(
      within(center).getByRole('button', { name: 'Semana' }),
    )
    await expect(left).toHaveTextContent('Semana')
  },
}

const ScreenLabels = ptBRVocabularyLabels
const ScreenEnglishLabels = enVocabularyLabels

const ScreenOnStateChange = fn()
const ScreenOnAction = fn()

const ScreenClearReports = () => {
  ScreenOnStateChange.mockClear()
  ScreenOnAction.mockClear()
}

const ScreenFill = (
  template: string,
  values: Record<string, number | string>,
) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''))

const ScreenStartsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const ScreenTitleOf = (id: string) => {
  const entry = entries.find((candidate) => candidate.id === id)
  if (!entry) throw new globalThis.Error(`The fixture has no entry ${id}.`)
  return entry.title
}

const ScreenAreaLabelOf = (id: string) => {
  const area = entryCatalogs.areas.find((candidate) => candidate.id === id)
  if (!area) throw new globalThis.Error(`The fixture has no area ${id}.`)
  return area.label
}

const ScreenSelectBoxOf = (container: HTMLElement, id: string) =>
  within(container).getByRole('checkbox', {
    name: ScreenStartsWith(
      ScreenFill(ScreenLabels.collection.selectRecord, {
        label: ScreenTitleOf(id),
      }),
    ),
  })

const ScreenCloseMenus = async () => {
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const ScreenOpenDisplay = async (container: HTMLElement) => {
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  await userEvent.click(
    within(container).getByRole('button', {
      name: ScreenStartsWith(ScreenLabels.viewSettings.display),
    }),
  )
  return within(await screen.findByRole('menu'))
}

const ScreenChooseInDisplay = async (
  container: HTMLElement,
  item: string,
  option: string,
  role: 'menuitemcheckbox' | 'menuitemradio' = 'menuitemradio',
) => {
  const menu = await ScreenOpenDisplay(container)
  await userEvent.click(
    menu.getByRole('menuitem', { name: ScreenStartsWith(item) }),
  )
  await userEvent.click(
    await screen.findByRole(role, { name: ScreenStartsWith(option) }),
  )
}

const ScreenOpenViews = async (container: HTMLElement, current: string) => {
  await userEvent.click(
    within(container).getByRole('button', { name: ScreenStartsWith(current) }),
  )
  const dialog = await screen.findByRole('dialog')
  await waitFor(() => expect(dialog).toBeVisible())
  return within(dialog)
}

const ScreenExpectViewsClosed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

const ScreenRowsOf = (container: HTMLElement) =>
  Array.from(within(container).getByRole('table').querySelectorAll('tbody tr'))

const ScreenCloseViews = async () => {
  await userEvent.keyboard('{Escape}')
  await ScreenExpectViewsClosed()
}

const ScreenOpenViewOptions = async (
  views: Awaited<ReturnType<typeof ScreenOpenViews>>,
  savedView: string,
) => {
  await userEvent.click(
    views.getByRole('button', {
      name: ScreenFill(ScreenLabels.viewSwitcher.options, { label: savedView }),
    }),
  )
  return within(await screen.findByRole('menu'))
}

const ScreenUpdatePrefix = ScreenStartsWith(
  ScreenLabels.viewSwitcher.update.split('{label}')[0],
)

const ScreenOptionsPrefix = ScreenStartsWith(
  ScreenLabels.viewSwitcher.options.split('{label}')[0],
)

type ScreenSavedViewList = NonNullable<ScreenEntriesViewProps['savedViews']>

const ScreenCreatedView = { id: 'created', label: 'Minha visualização' }
const ScreenRenamedLabel = 'Renomeada'

function ScreenSavedViewsHarness(props: ScreenEntriesViewProps) {
  const [savedViews, setSavedViews] = useState<ScreenSavedViewList>(
    props.savedViews ?? [],
  )
  return (
    <Collection
      locale="pt-BR"
      {...props}
      onAction={(action) => {
        props.onAction?.(action)
        if (action.type !== 'savedView') return
        setSavedViews((current) => {
          if (action.operation === 'create')
            return [...current, ScreenCreatedView]
          if (action.operation === 'rename')
            return current.map((view) =>
              view.id === action.savedViewId
                ? { ...view, label: ScreenRenamedLabel }
                : view,
            )
          if (action.operation === 'delete')
            return current.filter((view) => view.id !== action.savedViewId)
          return current
        })
      }}
      savedViews={savedViews}
    />
  )
}

const ScreenScopedView = defineCollection({
  ...entriesView,
  filters: {
    ...entriesView.filters,
    read: {
      options: {
        by: 'view',
        map: { late: ['read', 'unread'], unread: ['unread'] },
      },
    },
  },
  views: { all: true, items: ['unread', 'late'] },
})

const ScreenScopedParts = defineCollectionParts(ScreenScopedView, {
  cells: entriesParts.cells,
  icons: entriesParts.icons,
})

const ScreenTitledView = (title: string) =>
  defineCollection({
    ...entriesView,
    texts: { ...entriesView.texts, title },
  })

const ScreenPagedArgs = { pageCount: 3, pageSize: 8, total: 24 }

export const Sort: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    ...ScreenPagedArgs,
    defaultState: { page: 2 },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    await ScreenChooseInDisplay(
      canvasElement,
      ScreenLabels.viewSettings.sortBy,
      entriesView.labels.sorts.oldest,
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        sort: { direction: 'asc', id: 'oldest' },
      }),
      { sort: { direction: 'asc', id: 'oldest' }, type: 'sort' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await ScreenCloseMenus()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
  },
}

export const SortDirection: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const menu = await ScreenOpenDisplay(canvasElement)
    const descending = menu.getByRole('menuitemcheckbox', {
      name: ScreenLabels.viewSettings.sortDescending,
    })
    await expect(descending).toBeChecked()
    await userEvent.click(descending)
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'newest' } }),
      { sort: { direction: 'asc', id: 'newest' }, type: 'sort' },
    )
    await expect(descending).not.toBeChecked()
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await ScreenCloseMenus()
  },
}

export const DisplaySections: Story = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  play: async ({ canvasElement }) => {
    const menu = await ScreenOpenDisplay(canvasElement)
    await expect(
      menu.getByRole('group', { name: ScreenLabels.viewSettings.organizeBy }),
    ).toBeVisible()
    await expect(
      menu.queryByRole('group', { name: ScreenLabels.viewSettings.display }),
    ).toBeNull()
    await ScreenCloseMenus()
  },
}

export const Filter: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    ...ScreenPagedArgs,
    defaultState: { page: 2 },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const rowTexts = () =>
      ScreenRowsOf(canvasElement).map((row) => row.textContent)
    const before = rowTexts()
    await expect(before).toHaveLength(entries.length)
    await ScreenChooseInDisplay(
      canvasElement,
      entriesView.labels.filters.read,
      entriesView.labels.options.read.unread,
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ filters: { read: 'unread' }, page: 1 }),
      { filter: 'read', type: 'filter', value: 'unread' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await ScreenCloseMenus()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(rowTexts()).toEqual(before)

    ScreenClearReports()
    await ScreenChooseInDisplay(
      canvasElement,
      entriesView.labels.filters.area,
      ScreenAreaLabelOf('legal'),
      'menuitemcheckbox',
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ filters: { area: ['legal'], read: 'unread' } }),
      { filter: 'area', type: 'filter', value: ['legal'] },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await ScreenCloseMenus()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(rowTexts()).toEqual(before)
  },
}

export const ClearFilters: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },

    ...ScreenPagedArgs,
    defaultState: {
      filters: { area: ['legal'], read: 'unread' },
      page: 2,
    },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const menu = await ScreenOpenDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: ScreenLabels.viewSettings.clearFilters,
      }),
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ filters: {}, page: 1 }),
      { type: 'clearFilters' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await ScreenCloseMenus()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
  },
}

export const ViewSwitch: Story = {
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },

    ...ScreenPagedArgs,
    defaultState: { filters: { read: 'read' }, page: 2, view: 'late' },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  render: (args) => (
    <StoryCollection
      locale="pt-BR"
      {...args}
      definition={ScreenScopedView}
      parts={ScreenScopedParts}
    />
  ),
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const views = await ScreenOpenViews(
      canvasElement,
      entriesView.labels.views.late,
    )
    await userEvent.click(
      views.getByRole('button', {
        name: ScreenStartsWith(entriesView.labels.views.unread),
      }),
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        filters: {},
        page: 1,
        savedViewId: null,
        view: 'unread',
      }),
      { type: 'view', view: 'unread' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await ScreenExpectViewsClosed()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
  },
}

export const SelectionAction: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    await userEvent.click(ScreenSelectBoxOf(canvasElement, 'e1'))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: ['e1'] }),
      { selectedIds: ['e1'], type: 'select' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()

    ScreenOnStateChange.mockClear()
    await userEvent.click(ScreenSelectBoxOf(canvasElement, 'e3'))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: ['e1', 'e3'] }),
      { selectedIds: ['e1', 'e3'], type: 'select' },
    )

    const bar = within(
      await within(canvasElement).findByRole('toolbar', {
        name: ScreenLabels.collection.selectionActions,
      }),
    )
    await expect(
      bar.getByText(
        ScreenFill(ScreenLabels.collectionCount.selectedCount.other, {
          count: 2,
        }),
      ),
    ).toBeVisible()
    await expect(
      bar.getByRole('button', { name: entriesView.labels.actions.open }),
    ).toBeDisabled()

    ScreenClearReports()
    await userEvent.click(
      bar.getByRole('button', { name: entriesView.labels.actions.markRead }),
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: [] }),
      { cause: 'action', selectedIds: [], type: 'select' },
    )
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenCalledWith({
      action: 'markRead',
      ids: ['e1'],
      type: 'run',
    })
    await expect(ScreenOnStateChange.mock.invocationCallOrder[0]).toBeLessThan(
      ScreenOnAction.mock.invocationCallOrder[0] as number,
    )
    await waitFor(() =>
      expect(
        within(canvasElement).queryByRole('toolbar', {
          name: ScreenLabels.collection.selectionActions,
        }),
      ).toBeNull(),
    )
    await expect(ScreenSelectBoxOf(canvasElement, 'e1')).not.toBeChecked()
  },
}

export const PageChange: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    ...ScreenPagedArgs,
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const footer = canvasElement.querySelector<HTMLElement>(
      '[data-slot="collection-pagination"]',
    )
    if (!footer)
      throw new globalThis.Error('The collection has no pagination footer.')
    const range = within(footer)
    const pagination = within(
      range.getByRole('navigation', {
        name: ScreenLabels.collection.pagination,
      }),
    )
    await expect(
      range.getByText(
        ScreenFill(ScreenLabels.collection.pageRange, {
          first: 1,
          last: 8,
          total: 24,
        }),
      ),
    ).toBeVisible()
    await userEvent.click(
      pagination.getByRole('button', {
        name: ScreenLabels.collection.nextPage,
      }),
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await expect(
      await range.findByText(
        ScreenFill(ScreenLabels.collection.pageRange, {
          first: 9,
          last: 16,
          total: 24,
        }),
      ),
    ).toBeVisible()
  },
}

export const OpenRecord: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const canvas = within(canvasElement)
    await expect(
      canvas.queryByRole('button', {
        name: ScreenFill(ScreenLabels.collection.openRecord, {
          label: ScreenTitleOf('e4'),
        }),
      }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', {
        name: ScreenFill(ScreenLabels.collection.openRecord, {
          label: ScreenTitleOf('e1'),
        }),
      }),
    )
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenCalledWith({
      id: 'e1',
      type: 'open',
    })
    await expect(ScreenOnStateChange).not.toHaveBeenCalled()
  },
}

const ScreenRowMenuOf = (container: HTMLElement, id: string) =>
  within(container).queryByRole('button', {
    name: ScreenFill(ScreenLabels.collection.recordActions, {
      label: ScreenTitleOf(id),
    }),
  })

const ScreenRunFromRowMenu = async (container: HTMLElement) => {
  ScreenClearReports()
  await expect(ScreenRowMenuOf(container, 'e3')).toBeNull()
  const trigger = ScreenRowMenuOf(container, 'e1')
  if (!trigger) throw new globalThis.Error('Entry e1 has no row menu.')
  await userEvent.click(trigger)
  await userEvent.click(
    await screen.findByRole('menuitem', {
      name: entriesView.labels.actions.markRead,
    }),
  )
  await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
  await expect(ScreenOnAction).toHaveBeenCalledWith({
    action: 'markRead',
    ids: ['e1'],
    type: 'run',
  })
  await expect(ScreenOnStateChange).not.toHaveBeenCalled()
}

export const RowMenu: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  play: async ({ canvasElement }) => {
    await ScreenRunFromRowMenu(canvasElement)
  },
}

export const GalleryRowMenu: Story = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  render: () => (
    <Collection
      locale="pt-BR"
      {...ScreenLayoutsProps}
      defaultState={{ layout: 'gallery' }}
      definition={layoutsView}
      onAction={ScreenOnAction}
      onStateChange={ScreenOnStateChange}
      parts={layoutsParts}
    />
  ),
  play: async ({ canvasElement }) => {
    await ScreenRunFromRowMenu(canvasElement)
  },
}

const ScreenPlainCreateView = defineCollection({
  ...entriesView,
  create: {},
  texts: { title: 'Entradas' },
})

const ScreenCreateMenuView = defineCollection({
  ...entriesView,
  create: { options: ['note', 'task'] },
  labels: {
    ...entriesView.labels,
    create: { note: 'Nova nota', task: 'Nova tarefa' },
  },
  texts: { title: 'Anotações' },
})

const ScreenCreateParts = {
  cells: entryCells,
  icons: entriesParts.icons,
}

const ScreenPlainCreateParts = defineCollectionParts(
  ScreenPlainCreateView,
  ScreenCreateParts,
)

const ScreenCreateMenuParts = defineCollectionParts(
  ScreenCreateMenuView,
  ScreenCreateParts,
)

export const Create: Story = {
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  render: (args) => (
    <>
      <StoryCollection
        locale="pt-BR"
        {...args}
        definition={ScreenPlainCreateView}
        parts={ScreenPlainCreateParts}
      />
      <StoryCollection
        locale="pt-BR"
        {...args}
        definition={ScreenCreateMenuView}
        parts={ScreenCreateMenuParts}
      />
    </>
  ),
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const [plain, menu] = within(canvasElement).getAllByRole('button', {
      name: ScreenLabels.collection.create,
    })
    await userEvent.click(plain)
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenLastCalledWith({ type: 'create' })

    await userEvent.click(menu)
    await userEvent.click(
      await screen.findByRole('menuitem', {
        name: ScreenCreateMenuView.labels.create.task,
      }),
    )
    await expect(ScreenOnAction).toHaveBeenCalledTimes(2)
    await expect(ScreenOnAction).toHaveBeenLastCalledWith({
      option: 'task',
      type: 'create',
    })
    await expect(ScreenOnStateChange).not.toHaveBeenCalled()
  },
}

const ScreenSortedView = defineCollection({
  ...entriesView,
  defaults: { sort: { direction: 'desc', id: 'due' } },
  labels: {
    ...entriesView.labels,
    sorts: { due: 'Prazo', owner: 'Responsável' },
  },
  sorts: ['due', 'owner'],
})

const ScreenSortedParts = defineCollectionParts(ScreenSortedView, {
  cells: entryCells,
  icons: entriesParts.icons,
})

export const GivenOrder: Story = {
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  render: (args) => (
    <StoryCollection
      locale="pt-BR"
      {...args}
      definition={ScreenSortedView}
      parts={ScreenSortedParts}
    />
  ),
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const expectGivenOrder = async () => {
      const rows = ScreenRowsOf(canvasElement)
      await expect(rows).toHaveLength(entries.length)
      for (const [index, entry] of entries.entries()) {
        await expect(rows[index]).toHaveTextContent(entry.title)
      }
    }
    await expectGivenOrder()
    await ScreenChooseInDisplay(
      canvasElement,
      ScreenLabels.viewSettings.sortBy,
      ScreenSortedView.labels.sorts.owner,
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'owner' } }),
      { sort: { direction: 'asc', id: 'owner' }, type: 'sort' },
    )
    await ScreenCloseMenus()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expectGivenOrder()
  },
}

const ScreenLabelledParts = defineCollectionParts(entriesView, {
  cells: {
    ...entriesParts.cells,
    owner: ({ labels, record }) => (
      <span>{`${labels.columns.owner}: ${record.owner}`}</span>
    ),
  },
  icons: entriesParts.icons,
  slots: { footer: ({ labels }) => <p>{labels.sorts.oldest}</p> },
})

export const PartsReadLabels: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    parts: ScreenLabelledParts,
  },
  play: async ({ canvasElement }) => {
    const rows = ScreenRowsOf(canvasElement)
    await expect(rows).toHaveLength(entries.length)
    for (const [index, entry] of entries.entries()) {
      await expect(rows[index]).toHaveTextContent(
        `${entriesView.labels.columns.owner}: ${entry.owner}`,
      )
    }
    await expect(
      within(canvasElement).getByText(entriesView.labels.sorts.oldest),
    ).toBeVisible()
  },
}

export const RetryError: Story = {
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  render: (args) => (
    <>
      <section aria-label="With handler">
        <StoryCollection
          locale="pt-BR"
          {...args}
          definition={ScreenTitledView('Com tratador')}
          error
        />
      </section>
      <section aria-label="Without handler">
        <StoryCollection
          locale="pt-BR"
          {...args}
          definition={ScreenTitledView('Sem tratador')}
          error
          onAction={undefined}
        />
      </section>
    </>
  ),
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const canvas = within(canvasElement)
    const handled = within(canvas.getByRole('region', { name: 'With handler' }))
    const bare = within(canvas.getByRole('region', { name: 'Without handler' }))
    await expect(handled.queryByRole('table')).toBeNull()
    await expect(
      handled.getByRole('toolbar', { name: ScreenLabels.collection.toolbar }),
    ).toBeVisible()
    await expect(handled.getByRole('alert')).toBeVisible()
    await expect(
      handled.getByText(ScreenLabels.viewStatus.errorTitle),
    ).toBeVisible()
    await expect(
      handled.getByText(ScreenLabels.viewStatus.errorDescription),
    ).toBeVisible()
    await userEvent.click(
      handled.getByRole('button', { name: ScreenLabels.viewStatus.retry }),
    )
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenCalledWith({ type: 'retry' })
    await expect(ScreenOnStateChange).not.toHaveBeenCalled()

    const bareRetry = bare.getByRole('button', {
      name: ScreenLabels.viewStatus.retry,
    })
    await expect(bareRetry).toBeVisible()
    await expect(userEvent.click(bareRetry)).resolves.toBeUndefined()
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
  },
}

export const StatesRender: Story = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  render: (args) => (
    <>
      <section aria-label="Loading">
        <StoryCollection
          locale="pt-BR"
          {...args}
          definition={ScreenTitledView('Carregando')}
          pending
          records={[]}
        />
      </section>
      <section aria-label="Empty">
        <StoryCollection
          locale="pt-BR"
          {...args}
          definition={ScreenTitledView('Vazia')}
          records={[]}
        />
      </section>
      <section aria-label="Filtered">
        <StoryCollection
          locale="pt-BR"
          {...args}
          definition={ScreenTitledView('Filtrada')}
          filtered
          records={[]}
        />
      </section>
      <section aria-label="Failed">
        <StoryCollection
          locale="pt-BR"
          {...args}
          definition={ScreenTitledView('Falhou')}
          error
        />
      </section>
      <section aria-label="English">
        <StoryCollection
          {...args}
          definition={ScreenTitledView('Inbox')}
          locale="en"
          records={[]}
        />
      </section>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const loading = within(canvas.getByRole('region', { name: 'Loading' }))
    await expect(loading.getByRole('table')).toHaveAttribute(
      'aria-busy',
      'true',
    )
    const loadingRows = loading.getAllByText(ScreenLabels.viewStatus.loadingRow)
    await expect(loadingRows.length).toBeGreaterThan(0)
    for (const row of loadingRows) {
      await expect(row.closest('[aria-busy="true"]')).not.toBeNull()
    }
    await expect(
      await within(canvas.getByRole('region', { name: 'Empty' })).findByText(
        ScreenLabels.viewStatus.empty,
      ),
    ).toBeVisible()
    await expect(
      await within(canvas.getByRole('region', { name: 'Filtered' })).findByText(
        ScreenLabels.viewStatus.emptyFiltered,
      ),
    ).toBeVisible()
    await expect(
      within(canvas.getByRole('region', { name: 'Failed' })).getByRole('alert'),
    ).toBeVisible()
    await expect(
      await within(canvas.getByRole('region', { name: 'English' })).findByText(
        ScreenEnglishLabels.viewStatus.empty,
      ),
    ).toBeVisible()
  },
}

const ScreenSavedViewArgs = {
  defaultState: { savedViewId: 'legal-open' },
  onAction: ScreenOnAction,
  onStateChange: ScreenOnStateChange,
  savedViewModified: true,
  savedViews: savedEntryViews,
}

const ScreenSavedViewsHarnessStory = metaComponent<CollectionStoryArgs>(
  ScreenSavedViewsHarness,
)

export const SavedViewTrip: Story = {
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  render: (args) => <ScreenSavedViewsHarnessStory {...args} />,
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    let views = await ScreenOpenViews(
      canvasElement,
      entriesView.labels.views.all,
    )
    await userEvent.click(
      views.getByRole('button', { name: ScreenLabels.viewSwitcher.create }),
    )
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenCalledWith({
      operation: 'create',
      savedViewId: null,
      type: 'savedView',
    })
    await expect(ScreenOnStateChange).not.toHaveBeenCalled()
    await ScreenExpectViewsClosed()
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)

    ScreenClearReports()
    views = await ScreenOpenViews(canvasElement, entriesView.labels.views.all)
    await userEvent.click(
      views.getByRole('button', {
        name: ScreenStartsWith(ScreenCreatedView.label),
      }),
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, savedViewId: ScreenCreatedView.id }),
      { savedViewId: ScreenCreatedView.id, type: 'savedView' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await ScreenExpectViewsClosed()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)

    ScreenClearReports()
    views = await ScreenOpenViews(canvasElement, ScreenCreatedView.label)
    let menu = await ScreenOpenViewOptions(views, ScreenCreatedView.label)
    await userEvent.click(
      menu.getByRole('menuitem', { name: ScreenLabels.viewSwitcher.rename }),
    )
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenCalledWith({
      operation: 'rename',
      savedViewId: ScreenCreatedView.id,
      type: 'savedView',
    })
    await expect(ScreenOnStateChange).not.toHaveBeenCalled()
    await ScreenExpectViewsClosed()
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)

    ScreenClearReports()
    views = await ScreenOpenViews(canvasElement, ScreenRenamedLabel)
    menu = await ScreenOpenViewOptions(views, ScreenRenamedLabel)
    await userEvent.click(
      menu.getByRole('menuitem', { name: ScreenLabels.viewSwitcher.delete }),
    )
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenCalledWith({
      operation: 'delete',
      savedViewId: ScreenCreatedView.id,
      type: 'savedView',
    })
    await expect(ScreenOnStateChange).not.toHaveBeenCalled()
    await ScreenExpectViewsClosed()
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
  },
}

export const SavedViewMenu: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },

    ...ScreenSavedViewArgs,
    defaultState: {
      savedViewId: 'legal-open',
      sort: { direction: 'asc', id: 'oldest' },
    },
  },
  play: async ({ canvasElement }) => {
    const current = savedEntryViews[0].label
    const other = savedEntryViews[1]

    ScreenClearReports()
    let views = await ScreenOpenViews(canvasElement, current)
    await userEvent.click(
      views.getByRole('button', { name: ScreenLabels.viewSwitcher.create }),
    )
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenCalledWith({
      operation: 'create',
      savedViewId: null,
      type: 'savedView',
    })
    await expect(ScreenOnStateChange).not.toHaveBeenCalled()
    await ScreenExpectViewsClosed()
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)

    ScreenClearReports()
    views = await ScreenOpenViews(canvasElement, current)
    await userEvent.click(
      views.getByRole('button', { name: ScreenUpdatePrefix }),
    )
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenCalledWith({
      operation: 'update',
      savedViewId: 'legal-open',
      type: 'savedView',
    })
    await expect(ScreenOnStateChange).not.toHaveBeenCalled()
    await ScreenExpectViewsClosed()
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)

    for (const [operation, label] of [
      ['rename', ScreenLabels.viewSwitcher.rename],
      ['duplicate', ScreenLabels.viewSwitcher.duplicate],
      ['delete', ScreenLabels.viewSwitcher.delete],
    ] as const) {
      ScreenClearReports()
      views = await ScreenOpenViews(canvasElement, current)
      const menu = await ScreenOpenViewOptions(views, other.label)
      await userEvent.click(menu.getByRole('menuitem', { name: label }))
      await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
      await expect(ScreenOnAction).toHaveBeenCalledWith({
        operation,
        savedViewId: other.id,
        type: 'savedView',
      })
      await expect(ScreenOnStateChange).not.toHaveBeenCalled()
      await ScreenExpectViewsClosed()
      await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    }

    ScreenClearReports()
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    const display = await ScreenOpenDisplay(canvasElement)
    await userEvent.click(
      display.getByRole('menuitem', {
        name: ScreenLabels.viewSettings.savePreference,
      }),
    )
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenCalledWith({
      state: expect.objectContaining({ savedViewId: 'legal-open' }),
      type: 'savePreference',
    })
    await expect(ScreenOnStateChange).not.toHaveBeenCalled()
    await ScreenCloseMenus()
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)

    ScreenClearReports()
    views = await ScreenOpenViews(canvasElement, current)
    await userEvent.click(
      views.getByRole('button', { name: ScreenStartsWith(other.label) }),
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, savedViewId: other.id }),
      { savedViewId: other.id, type: 'savedView' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await ScreenExpectViewsClosed()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
  },
}

export const SavedViewsOffered: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...ScreenSavedViewArgs,
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    parts: entriesParts,
    records: entries,
  },
  play: async ({ canvasElement }) => {
    const views = await ScreenOpenViews(canvasElement, savedEntryViews[0].label)
    const group = within(
      views.getByRole('group', { name: ScreenLabels.viewSwitcher.savedViews }),
    )
    for (const savedView of savedEntryViews) {
      await expect(
        group.getByRole('button', { name: ScreenStartsWith(savedView.label) }),
      ).toBeVisible()
    }
    const menu = await ScreenOpenViewOptions(views, savedEntryViews[1].label)
    await expect(
      menu.getAllByRole('menuitem').map((item) => item.textContent),
    ).toEqual([
      ScreenLabels.viewSwitcher.rename,
      ScreenLabels.viewSwitcher.duplicate,
      ScreenLabels.viewSwitcher.delete,
    ])
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(
      views.getByRole('button', { name: ScreenUpdatePrefix }),
    ).toBeVisible()
    await expect(
      views.getByRole('button', { name: ScreenLabels.viewSwitcher.create }),
    ).toBeVisible()
    await ScreenCloseViews()
  },
}

export const NoSavedViews: Story = {
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    savedViews: savedEntryViews,
  },
  render: (args) => (
    <StoryCollection
      locale="pt-BR"
      {...args}
      definition={ScreenScopedView}
      parts={ScreenScopedParts}
    />
  ),
  play: async ({ canvasElement }) => {
    const views = await ScreenOpenViews(
      canvasElement,
      entriesView.labels.views.all,
    )
    await expect(
      views.getByRole('button', {
        name: ScreenStartsWith(entriesView.labels.views.late),
      }),
    ).toBeVisible()
    await expect(
      views.queryByRole('group', {
        name: ScreenLabels.viewSwitcher.savedViews,
      }),
    ).toBeNull()
    await expect(
      views.queryByRole('button', { name: ScreenLabels.viewSwitcher.create }),
    ).toBeNull()
    await expect(
      views.queryByRole('button', {
        name: ScreenStartsWith(savedEntryViews[0].label),
      }),
    ).toBeNull()
    await expect(
      views.queryAllByRole('button', { name: ScreenOptionsPrefix }),
    ).toHaveLength(0)
    await ScreenCloseViews()
  },
}

export const Grouping: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
    records: groupedEntries,
  },
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const canvas = within(canvasElement)
    const legal = ScreenAreaLabelOf('legal')
    const collapseLegal = {
      name: ScreenStartsWith(
        ScreenFill(ScreenLabels.collection.collapseGroup, { group: legal }),
      ),
    }
    await expect(canvas.queryByRole('button', collapseLegal)).toBeNull()

    await ScreenChooseInDisplay(
      canvasElement,
      ScreenLabels.viewSettings.groupBy,
      entriesView.labels.groupings.area,
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        collapsedGroupIds: [],
        groupBy: 'area',
        page: 1,
      }),
      { groupBy: 'area', type: 'groupBy' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await ScreenCloseMenus()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)

    ScreenClearReports()
    await userEvent.click(await canvas.findByRole('button', collapseLegal))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ collapsedGroupIds: ['legal'] }),
      { collapsed: true, groupId: 'legal', type: 'collapseGroup' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(canvas.queryByText(ScreenTitleOf('e1'))).toBeNull(),
    )
    await expect(
      canvas.getByRole('button', {
        name: ScreenStartsWith(
          ScreenFill(ScreenLabels.collection.expandGroup, { group: legal }),
        ),
      }),
    ).toBeVisible()
  },
}

const ScreenFooterOf = (container: HTMLElement) => {
  const footer = container.querySelector<HTMLElement>(
    '[data-slot="collection-pagination"]',
  )
  if (!footer)
    throw new globalThis.Error('The collection has no pagination footer.')
  return within(footer)
}

const ScreenSelectionBarOf = (container: HTMLElement) =>
  within(container).queryByRole('toolbar', {
    name: ScreenLabels.collection.selectionActions,
  })

const ScreenExpectRange = (
  container: HTMLElement,
  range: { first: number; last: number },
) =>
  expect(
    ScreenFooterOf(container).getByText(
      ScreenFill(ScreenLabels.collection.pageRange, { ...range, total: 24 }),
    ),
  ).toBeVisible()

const ScreenNextPageOf = (container: HTMLElement) =>
  within(
    ScreenFooterOf(container).getByRole('navigation', {
      name: ScreenLabels.collection.pagination,
    }),
  ).getByRole('button', { name: ScreenLabels.collection.nextPage })

type ScreenEntriesState = NonNullable<ScreenEntriesViewProps['state']>

function ScreenControlledHarness(props: ScreenEntriesViewProps) {
  const [state, setState] = useState<ScreenEntriesState>({
    ...initialCollectionState(entriesView),
    page: 2,
    selectedIds: ['e3'],
  })
  return (
    <Collection
      locale="pt-BR"
      {...props}
      onStateChange={(next, change) => {
        props.onStateChange?.(next, change)
        setState(next)
      }}
      state={state}
    />
  )
}

const ScreenControlledHarnessStory = metaComponent<CollectionStoryArgs>(
  ScreenControlledHarness,
)

export const Controlled: Story = {
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    ...ScreenPagedArgs,
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  render: (args) => <ScreenControlledHarnessStory {...args} />,
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    await expect(ScreenSelectBoxOf(canvasElement, 'e3')).toBeChecked()
    await expect(ScreenSelectBoxOf(canvasElement, 'e1')).not.toBeChecked()
    await ScreenExpectRange(canvasElement, { first: 9, last: 16 })
    await expect(
      within(canvasElement).getByText(
        ScreenFill(ScreenLabels.collectionCount.selectedCount.one, {
          count: 1,
        }),
      ),
    ).toBeVisible()

    await userEvent.click(ScreenSelectBoxOf(canvasElement, 'e1'))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 2,
        selectedIds: expect.arrayContaining(['e1', 'e3']),
      }),
      { selectedIds: expect.arrayContaining(['e1', 'e3']), type: 'select' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(ScreenSelectBoxOf(canvasElement, 'e1')).toBeChecked(),
    )
    await expect(ScreenSelectBoxOf(canvasElement, 'e3')).toBeChecked()
    await expect(
      within(canvasElement).getByText(
        ScreenFill(ScreenLabels.collectionCount.selectedCount.other, {
          count: 2,
        }),
      ),
    ).toBeVisible()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)

    ScreenClearReports()
    await userEvent.click(ScreenNextPageOf(canvasElement))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 3, selectedIds: [] }),
      { page: 3, type: 'page' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await waitFor(() =>
      ScreenExpectRange(canvasElement, { first: 17, last: 24 }),
    )
    await waitFor(() => expect(ScreenSelectionBarOf(canvasElement)).toBeNull())
    await expect(ScreenSelectBoxOf(canvasElement, 'e1')).not.toBeChecked()
    await expect(ScreenSelectBoxOf(canvasElement, 'e3')).not.toBeChecked()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)

    ScreenClearReports()
    await ScreenChooseInDisplay(
      canvasElement,
      ScreenLabels.viewSettings.sortBy,
      entriesView.labels.sorts.oldest,
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        sort: { direction: 'asc', id: 'oldest' },
      }),
      { sort: { direction: 'asc', id: 'oldest' }, type: 'sort' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await ScreenCloseMenus()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await waitFor(() => ScreenExpectRange(canvasElement, { first: 1, last: 8 }))

    const sortMenu = await ScreenOpenDisplay(canvasElement)
    await userEvent.click(
      sortMenu.getByRole('menuitem', {
        name: ScreenStartsWith(ScreenLabels.viewSettings.sortBy),
      }),
    )
    await expect(
      await screen.findByRole('menuitemradio', {
        name: ScreenStartsWith(entriesView.labels.sorts.oldest),
      }),
    ).toBeChecked()
    await ScreenCloseMenus()
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
  },
}

export const Rejected: Story = {
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    ...ScreenPagedArgs,
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  render: (args) => (
    <StoryCollection
      locale="pt-BR"
      {...args}
      state={initialCollectionState(entriesView)}
    />
  ),
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const select = { selectedIds: ['e1'], type: 'select' }
    await userEvent.click(ScreenSelectBoxOf(canvasElement, 'e1'))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ selectedIds: ['e1'] }),
      select,
    )
    await expect(ScreenSelectBoxOf(canvasElement, 'e1')).not.toBeChecked()
    await expect(ScreenSelectionBarOf(canvasElement)).toBeNull()

    await userEvent.click(ScreenSelectBoxOf(canvasElement, 'e1'))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(2)
    await expect(ScreenOnStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ selectedIds: ['e1'] }),
      select,
    )
    await expect(ScreenSelectBoxOf(canvasElement, 'e1')).not.toBeChecked()
    await expect(ScreenOnAction).not.toHaveBeenCalled()

    ScreenClearReports()
    await userEvent.click(ScreenNextPageOf(canvasElement))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
    await ScreenExpectRange(canvasElement, { first: 1, last: 8 })

    await userEvent.click(ScreenNextPageOf(canvasElement))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(2)
    await expect(ScreenOnStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
    await ScreenExpectRange(canvasElement, { first: 1, last: 8 })
    await expect(ScreenOnAction).not.toHaveBeenCalled()
  },
}

export const PageSelection: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    ...ScreenPagedArgs,
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    await userEvent.click(ScreenSelectBoxOf(canvasElement, 'e1'))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(
      await within(canvasElement).findByRole('toolbar', {
        name: ScreenLabels.collection.selectionActions,
      }),
    ).toBeVisible()

    ScreenClearReports()
    await userEvent.click(ScreenNextPageOf(canvasElement))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 2, selectedIds: [] }),
      { page: 2, type: 'page' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await waitFor(() => expect(ScreenSelectionBarOf(canvasElement)).toBeNull())
    await expect(ScreenSelectBoxOf(canvasElement, 'e1')).not.toBeChecked()

    ScreenClearReports()
    await userEvent.click(ScreenSelectBoxOf(canvasElement, 'e5'))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: ['e5'] }),
      { selectedIds: ['e5'], type: 'select' },
    )
    const bar = within(
      await within(canvasElement).findByRole('toolbar', {
        name: ScreenLabels.collection.selectionActions,
      }),
    )
    await expect(
      bar.getByText(
        ScreenFill(ScreenLabels.collectionCount.selectedCount.one, {
          count: 1,
        }),
      ),
    ).toBeVisible()

    ScreenClearReports()
    await userEvent.click(
      bar.getByRole('button', { name: entriesView.labels.actions.markRead }),
    )
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenCalledWith({
      action: 'markRead',
      ids: ['e5'],
      type: 'run',
    })
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
  },
}

export const ErrorPending: Story = {
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  render: (args) => (
    <>
      <section aria-label="Without records">
        <StoryCollection
          locale="pt-BR"
          {...args}
          definition={ScreenTitledView('Sem registros')}
          error
          pending
          records={[]}
        />
      </section>
      <section aria-label="With records">
        <StoryCollection
          locale="pt-BR"
          {...args}
          definition={ScreenTitledView('Com registros')}
          error
          pending
        />
      </section>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const name of ['Without records', 'With records']) {
      const section = within(canvas.getByRole('region', { name }))
      await expect(section.getByRole('alert')).toBeVisible()
      await expect(
        section.getByText(ScreenLabels.viewStatus.errorTitle),
      ).toBeVisible()
      await expect(section.queryByRole('table')).toBeNull()
      await expect(
        section.queryAllByText(ScreenLabels.viewStatus.loadingRow),
      ).toHaveLength(0)
      await expect(
        section.getByRole('toolbar', { name: ScreenLabels.collection.toolbar }),
      ).toBeVisible()
    }
  },
}

const ScreenOpenRecordPrefix = ScreenStartsWith(
  ScreenLabels.collection.openRecord.split('{label}')[0],
)

export const NoHandler: Story = {
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  render: (args) => (
    <>
      <section aria-label="With handler">
        <StoryCollection
          locale="pt-BR"
          {...args}
          definition={ScreenTitledView('Com tratador')}
        />
      </section>
      <section aria-label="Without handler">
        <StoryCollection
          locale="pt-BR"
          {...args}
          definition={ScreenTitledView('Sem tratador')}
          onAction={undefined}
        />
      </section>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const handled = within(canvas.getByRole('region', { name: 'With handler' }))
    const bare = within(canvas.getByRole('region', { name: 'Without handler' }))
    await expect(
      handled.getAllByRole('button', { name: ScreenOpenRecordPrefix }).length,
    ).toBeGreaterThan(0)
    await expect(bare.getAllByRole('row').length).toBeGreaterThan(
      entries.length,
    )
    await expect(
      bare.queryAllByRole('button', { name: ScreenOpenRecordPrefix }),
    ).toHaveLength(0)
  },
}

type ScreenDrawnLayout =
  'calendar' | 'datatable' | 'gallery' | 'kanban' | 'list'

const ScreenChooseLayout = async (
  container: HTMLElement,
  layout: ScreenDrawnLayout,
) => {
  const menu = await ScreenOpenDisplay(container)
  await userEvent.click(
    menu.getByRole('menuitemradio', { name: ScreenLabels.viewLayout[layout] }),
  )
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const ScreenListRowsOf = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>('[data-slot="list-row"]'))

const ScreenGalleryCardsOf = (container: HTMLElement) =>
  Array.from(
    container.querySelectorAll<HTMLElement>(
      '[data-slot="gallery-view"] article',
    ),
  )

const ScreenRecordOf = (records: readonly HTMLElement[], id: string) => {
  const found = records.find((record) =>
    record.textContent?.includes(ScreenTitleOf(id)),
  )
  if (!found) throw new globalThis.Error(`No record shows entry ${id}.`)
  return found
}

const ScreenKeptState = {
  filters: { read: 'unread' },
  page: 2,
  selectedIds: ['e1'],
  sort: { direction: 'asc', id: 'oldest' },
} as const

const ScreenExpectOneLayoutChange = async (layout: ScreenDrawnLayout) => {
  await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
  await expect(ScreenOnStateChange).toHaveBeenCalledWith(
    expect.objectContaining({ ...ScreenKeptState, layout }),
    { layout, type: 'layout' },
  )
  await expect(ScreenOnAction).not.toHaveBeenCalled()
}

export const LayoutSwitch: Story = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  render: () => (
    <Collection
      locale="pt-BR"
      {...ScreenLayoutsProps}
      {...ScreenPagedArgs}
      defaultState={ScreenKeptState}
      definition={layoutsView}
      onAction={ScreenOnAction}
      onStateChange={ScreenOnStateChange}
      parts={layoutsParts}
    />
  ),
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const selected = ScreenFill(
      ScreenLabels.collectionCount.selectedCount.one,
      {
        count: 1,
      },
    )
    await expect(ScreenRowsOf(canvasElement)).toHaveLength(entries.length)
    await expect(ScreenSelectBoxOf(canvasElement, 'e1')).toBeChecked()

    await ScreenChooseLayout(canvasElement, 'list')
    await ScreenExpectOneLayoutChange('list')
    await waitFor(() =>
      expect(ScreenListRowsOf(canvasElement)).toHaveLength(entries.length),
    )
    await expect(within(canvasElement).queryByRole('table')).toBeNull()
    const firstRow = ScreenRecordOf(ScreenListRowsOf(canvasElement), 'e1')
    await expect(firstRow).toHaveAttribute('data-state', 'selected')
    await expect(
      ScreenRecordOf(ScreenListRowsOf(canvasElement), 'e2'),
    ).not.toHaveAttribute('data-state')
    await expect(within(firstRow).getByText('Marina Costa')).toBeVisible()
    await expect(
      within(ScreenSelectionBarOf(canvasElement) as HTMLElement).getByText(
        selected,
      ),
    ).toBeVisible()
    await expect(
      within(ScreenRecordOf(ScreenListRowsOf(canvasElement), 'e4')).queryByRole(
        'button',
      ),
    ).toBeNull()

    ScreenClearReports()
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: ScreenTitleOf('e2') }),
    )
    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenCalledWith({
      id: 'e2',
      type: 'open',
    })
    await expect(ScreenOnStateChange).not.toHaveBeenCalled()

    ScreenClearReports()
    await ScreenChooseLayout(canvasElement, 'gallery')
    await ScreenExpectOneLayoutChange('gallery')
    await waitFor(() =>
      expect(ScreenGalleryCardsOf(canvasElement)).toHaveLength(entries.length),
    )
    await expect(ScreenListRowsOf(canvasElement)).toHaveLength(0)
    await expect(
      ScreenRecordOf(ScreenGalleryCardsOf(canvasElement), 'e1'),
    ).toHaveAttribute('data-state', 'selected')
    await expect(
      within(ScreenSelectionBarOf(canvasElement) as HTMLElement).getByText(
        selected,
      ),
    ).toBeVisible()

    ScreenClearReports()
    const menu = await ScreenOpenDisplay(canvasElement)
    await expect(
      menu.getByRole('menuitemradio', {
        name: ScreenLabels.viewLayout.gallery,
      }),
    ).toBeChecked()
    await expect(
      menu.queryByRole('menuitem', {
        name: ScreenStartsWith(ScreenLabels.viewSettings.groupBy),
      }),
    ).toBeNull()
    await expect(
      menu.getByRole('menuitem', {
        name: ScreenStartsWith(ScreenLabels.viewSettings.sortBy),
      }),
    ).toBeVisible()
    await userEvent.click(
      menu.getByRole('menuitemradio', {
        name: ScreenLabels.viewLayout.datatable,
      }),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await ScreenExpectOneLayoutChange('datatable')
    await waitFor(() =>
      expect(ScreenRowsOf(canvasElement)).toHaveLength(entries.length),
    )
    await expect(ScreenSelectBoxOf(canvasElement, 'e1')).toBeChecked()
    await expect(ScreenGalleryCardsOf(canvasElement)).toHaveLength(0)
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
  },
}

const ScreenTitledLayoutsView = (title: string) =>
  defineCollection({
    ...layoutsView,
    texts: { ...layoutsView.texts, title },
  })

export const LayoutStatesRender: Story = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  render: () => (
    <>
      <section aria-label="List loading">
        <Collection
          locale="pt-BR"
          catalogs={entryCatalogs}
          defaultState={{ layout: 'list' }}
          definition={ScreenTitledLayoutsView('Lista carregando')}
          parts={layoutsParts}
          pending
          records={[]}
        />
      </section>
      <section aria-label="Gallery empty">
        <Collection
          locale="pt-BR"
          catalogs={entryCatalogs}
          defaultState={{ layout: 'gallery' }}
          definition={ScreenTitledLayoutsView('Galeria vazia')}
          parts={layoutsParts}
          records={[]}
        />
      </section>
      <section aria-label="List filtered">
        <Collection
          locale="pt-BR"
          catalogs={entryCatalogs}
          defaultState={{ layout: 'list' }}
          definition={ScreenTitledLayoutsView('Lista filtrada')}
          filtered
          parts={layoutsParts}
          records={[]}
        />
      </section>
      <section aria-label="Gallery failed">
        <Collection
          locale="pt-BR"
          catalogs={entryCatalogs}
          defaultState={{ layout: 'gallery' }}
          definition={ScreenTitledLayoutsView('Galeria com erro')}
          error
          parts={layoutsParts}
          records={entries}
        />
      </section>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const sectionOf = (name: string) =>
      canvas.getByRole('region', { name }) as HTMLElement

    const loading = sectionOf('List loading')
    await expect(
      (
        await within(loading).findAllByRole('status', {
          name: ScreenLabels.viewStatus.loadingRow,
        })
      ).length,
    ).toBeGreaterThan(0)
    await expect(
      ScreenListRowsOf(loading).filter((row) => !row.closest('output')),
    ).toHaveLength(0)

    const empty = sectionOf('Gallery empty')
    await expect(
      await within(empty).findByText(ScreenLabels.viewStatus.empty),
    ).toBeVisible()
    await expect(ScreenGalleryCardsOf(empty)).toHaveLength(0)

    const filtered = sectionOf('List filtered')
    await expect(
      await within(filtered).findByText(ScreenLabels.viewStatus.emptyFiltered),
    ).toBeVisible()

    const failed = sectionOf('Gallery failed')
    await expect(within(failed).getByRole('alert')).toBeVisible()
    await expect(ScreenGalleryCardsOf(failed)).toHaveLength(0)
  },
}

const ScreenRegionOf = (container: HTMLElement, name: string) =>
  within(within(container).getByRole('region', { name }))

const ScreenDragHandleName = (id: string) => `Mover ${ScreenTitleOf(id)}`

const ScreenDragOverlay = () => document.querySelector('[data-dnd-overlay]')

export const KanbanMove: Story = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  render: () => (
    <ScreenMovingBoard
      locale="pt-BR"
      defaultState={{ layout: 'list' }}
      onAction={ScreenOnAction}
      onStateChange={ScreenOnStateChange}
    />
  ),
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const legal = ScreenAreaLabelOf('legal')
    const finance = ScreenAreaLabelOf('finance')

    await ScreenChooseLayout(canvasElement, 'kanban')
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ groupBy: 'area', layout: 'kanban' }),
      { layout: 'kanban', type: 'layout' },
    )
    const legalColumn = await waitFor(() =>
      ScreenRegionOf(canvasElement, legal),
    )
    await expect(legalColumn.getByText(ScreenTitleOf('e4'))).toBeVisible()
    await expect(
      legalColumn.queryByRole('button', { name: ScreenDragHandleName('e4') }),
    ).toBeNull()

    ScreenClearReports()
    legalColumn
      .getByRole('button', { name: ScreenDragHandleName('e1') })
      .focus()
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(ScreenDragOverlay()).not.toBeEmptyDOMElement())
    await userEvent.keyboard('[ArrowRight]')
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(ScreenDragOverlay()).toBeEmptyDOMElement())

    await expect(ScreenOnAction).toHaveBeenCalledTimes(1)
    await expect(ScreenOnAction).toHaveBeenCalledWith({
      groupBy: 'area',
      id: 'e1',
      to: 'finance',
      type: 'move',
    })
    await expect(ScreenOnStateChange).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(
        ScreenRegionOf(canvasElement, finance).getByText(ScreenTitleOf('e1')),
      ).toBeVisible(),
    )
  },
}

export const ListRowSelection: Story = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  render: () => (
    <Collection
      locale="pt-BR"
      catalogs={entryCatalogs}
      defaultState={{ layout: 'list' }}
      definition={boardView}
      onAction={ScreenOnAction}
      onStateChange={ScreenOnStateChange}
      parts={boardParts}
      records={entries}
    />
  ),
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    await userEvent.click(ScreenSelectBoxOf(canvasElement, 'e2'))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: ['e2'] }),
      { selectedIds: ['e2'], type: 'select' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(
        ScreenRecordOf(ScreenListRowsOf(canvasElement), 'e2'),
      ).toHaveAttribute('data-state', 'selected'),
    )
    await expect(ScreenSelectBoxOf(canvasElement, 'e2')).toBeChecked()

    ScreenClearReports()
    await userEvent.click(ScreenSelectBoxOf(canvasElement, 'e2'))
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: [] }),
      { selectedIds: [], type: 'select' },
    )
    await waitFor(() =>
      expect(ScreenSelectBoxOf(canvasElement, 'e2')).not.toBeChecked(),
    )

    ScreenClearReports()
    const allIds = entries.map((entry) => entry.id)
    const selectAll = within(canvasElement).getByRole('checkbox', {
      name: ScreenLabels.collection.selectAll,
    })
    await userEvent.click(selectAll)
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: allIds }),
      { selectedIds: allIds, type: 'select' },
    )
    await waitFor(() =>
      expect(ScreenSelectBoxOf(canvasElement, 'e8')).toBeChecked(),
    )
    await expect(selectAll).toBeChecked()

    ScreenClearReports()
    await userEvent.click(selectAll)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: [] }),
      { selectedIds: [], type: 'select' },
    )
    await waitFor(() =>
      expect(ScreenSelectBoxOf(canvasElement, 'e8')).not.toBeChecked(),
    )
  },
}

const ScreenListGroupLabels = (container: HTMLElement) =>
  Array.from(
    container.querySelectorAll<HTMLElement>('[data-slot="list-group"]'),
  ).map(
    (group) =>
      document.getElementById(group.getAttribute('aria-labelledby') ?? '')
        ?.textContent,
  )

export const GroupedListCollapse: Story = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  render: () => (
    <Collection
      locale="pt-BR"
      catalogs={entryCatalogs}
      defaultState={{ groupBy: 'area', layout: 'list' }}
      definition={boardView}
      onAction={ScreenOnAction}
      onStateChange={ScreenOnStateChange}
      parts={boardParts}
      records={entries}
    />
  ),
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const legal = ScreenAreaLabelOf('legal')
    await waitFor(() =>
      expect(ScreenListGroupLabels(canvasElement)).toEqual(
        entryCatalogs.areas.map((area) => area.label),
      ),
    )
    const legalGroup = ScreenRegionOf(canvasElement, legal)
    const legalEntries = entries.filter((entry) => entry.area === 'legal')
    await expect(legalEntries.map((entry) => entry.id)).toEqual([
      'e1',
      'e4',
      'e7',
    ])
    for (const entry of legalEntries) {
      await expect(legalGroup.getByText(entry.title)).toBeVisible()
    }
    await expect(legalGroup.getAllByRole('article')).toHaveLength(
      legalEntries.length,
    )

    const menu = await ScreenOpenDisplay(canvasElement)
    await expect(
      menu.getByRole('menuitem', {
        name: ScreenStartsWith(ScreenLabels.viewSettings.groupBy),
      }),
    ).toBeVisible()
    await ScreenCloseMenus()

    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: ScreenFill(ScreenLabels.collection.collapseGroup, {
          group: legal,
        }),
      }),
    )
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ collapsedGroupIds: ['legal'] }),
      { collapsed: true, groupId: 'legal', type: 'collapseGroup' },
    )
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(within(canvasElement).queryByText(ScreenTitleOf('e1'))).toBeNull(),
    )
    await expect(
      within(canvasElement).getByRole('button', {
        name: ScreenFill(ScreenLabels.collection.expandGroup, { group: legal }),
      }),
    ).toBeVisible()
  },
}

const ScreenNextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)))

const ScreenCenterOf = (element: Element) => {
  const { height, left, top, width } = element.getBoundingClientRect()
  return { clientX: left + width / 2, clientY: top + height / 2 }
}

async function ScreenDragWithPointer(from: Element, to: Element) {
  const pointer = {
    bubbles: true,
    button: 0,
    buttons: 1,
    cancelable: true,
    composed: true,
    isPrimary: true,
    pointerId: 1,
    pointerType: 'mouse',
  }
  const start = ScreenCenterOf(from)
  const end = ScreenCenterOf(to)
  const steps = 12

  from.dispatchEvent(new PointerEvent('pointerdown', { ...pointer, ...start }))
  for (let step = 1; step <= steps; step += 1) {
    document.dispatchEvent(
      new PointerEvent('pointermove', {
        ...pointer,
        clientX: start.clientX + ((end.clientX - start.clientX) * step) / steps,
        clientY: start.clientY + ((end.clientY - start.clientY) * step) / steps,
      }),
    )
    await ScreenNextFrame()
    await ScreenNextFrame()
  }
  document.dispatchEvent(
    new PointerEvent('pointerup', { ...pointer, buttons: 0, ...end }),
  )
}

const ScreenMonthCellOf = (container: HTMLElement, day: number) => {
  const key = `2026-12-${String(day).padStart(2, '0')}`
  const cell = container.querySelector<HTMLElement>(
    `[data-slot="calendar-month-grid"] [data-calendar-date="${key}"]`,
  )
  if (!cell) throw new globalThis.Error(`The month shows no day ${key}.`)
  return cell
}

export const CalendarReschedule: Story = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  render: () => (
    <ScreenReschedulingCalendar
      locale="pt-BR"
      defaultState={{ layout: 'datatable' }}
      onAction={ScreenOnAction}
      onStateChange={ScreenOnStateChange}
    />
  ),
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    await ScreenChooseLayout(canvasElement, 'calendar')
    await expect(ScreenOnStateChange).toHaveBeenCalledTimes(1)
    await expect(ScreenOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ layout: 'calendar' }),
      { layout: 'calendar', type: 'layout' },
    )
    const chip = await waitFor(() =>
      within(ScreenMonthCellOf(canvasElement, 12)).getByText(
        ScreenTitleOf('e1'),
      ),
    )

    ScreenClearReports()
    await ScreenDragWithPointer(chip, ScreenMonthCellOf(canvasElement, 16))

    await waitFor(() => expect(ScreenOnAction).toHaveBeenCalledTimes(1))
    await expect(ScreenOnAction).toHaveBeenCalledWith({
      event: 'reschedule',
      payload: expect.objectContaining({
        isAllDay: true,
        recordKey: 'e1',
        sourceStart: ScreenDayStart(ScreenDecemberDay(12)),
        start: ScreenDayStart(ScreenDecemberDay(16)),
      }),
      type: 'event',
    })
    await expect(ScreenOnStateChange).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(
        within(ScreenMonthCellOf(canvasElement, 16)).getByText(
          ScreenTitleOf('e1'),
        ),
      ).toBeVisible(),
    )
  },
}

const ScreenPendingCreateParts = defineCollectionParts(ScreenPlainCreateView, {
  ...ScreenCreateParts,
  slots: {
    toolbarEnd: ({ pending }) => (
      <button disabled={pending} type="button">
        Exportar
      </button>
    ),
  },
})

export const CreatePending: Story = {
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    pending: true,
  },
  render: (args) => (
    <StoryCollection
      locale="pt-BR"
      {...args}
      definition={ScreenPlainCreateView}
      parts={ScreenPendingCreateParts}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('button', { name: ScreenLabels.collection.create }),
    ).toHaveAttribute('aria-disabled', 'true')
    await expect(
      canvas.getByRole('button', { name: 'Exportar' }),
    ).toBeDisabled()
  },
}

export const CatalogLoading: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },
    catalogs: {},
    catalogsLoading: { areas: true },
  },
  play: async ({ canvasElement }) => {
    const menu = await ScreenOpenDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: ScreenStartsWith(entriesView.labels.filters.area),
      }),
    )
    await waitFor(() =>
      expect(
        document.querySelectorAll(
          '[role="menu"][aria-busy="true"] [data-slot="skeleton"]',
        ),
      ).toHaveLength(3),
    )
    await ScreenCloseMenus()
  },
}

const ScreenBlockedReason = 'Sem permissão'

export const ActionDisabledReason: Story = {
  render: (args) => <StoryCollection locale="pt-BR" {...args} />,
  args: {
    ...{
      catalogs: entryCatalogs,
      counts: entryCounts,
      definition: entriesView,
      onAction: fn(),
      onStateChange: fn(),
      parts: entriesParts,
      records: entries,
    },

    actionState: ({ action }: { action: string }) =>
      action === 'markRead'
        ? { disabled: true, reason: ScreenBlockedReason }
        : undefined,
    onAction: ScreenOnAction,
    onStateChange: ScreenOnStateChange,
  },
  play: async ({ canvasElement }) => {
    ScreenClearReports()
    const trigger = ScreenRowMenuOf(canvasElement, 'e1')
    if (!trigger) throw new globalThis.Error('Entry e1 has no row menu.')
    await userEvent.click(trigger)
    const item = await screen.findByRole('menuitem', {
      name: ScreenStartsWith(entriesView.labels.actions.markRead),
    })
    await expect(item).toHaveAttribute('aria-disabled', 'true')
    await expect(within(item).getByText(ScreenBlockedReason)).toBeVisible()
    await expect(ScreenOnAction).not.toHaveBeenCalled()
    await ScreenCloseMenus()

    await userEvent.click(ScreenSelectBoxOf(canvasElement, 'e1'))
    const bar = within(
      await within(canvasElement).findByRole('toolbar', {
        name: ScreenLabels.collection.selectionActions,
      }),
    )
    const button = bar.getByRole('button', {
      name: entriesView.labels.actions.markRead,
    })
    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute('title', ScreenBlockedReason)
  },
}

const PinnedDocumentsView = defineCollection({
  actions: {
    pin: { on: 'selection', when: { pinned: false } },
    unpin: { on: 'selection', when: { pinned: true } },
  },
  columns: [
    { grow: true, id: 'title', size: 320 },
    { id: 'kind', size: 160 },
  ],
  key: 'pinned-documents',
  labels: {
    actions: { pin: 'Fixar', unpin: 'Desafixar' },
    columns: { kind: 'Tipo', title: 'Título' },
  },
  layouts: { datatable: true, gallery: true },
  record: {
    key: 'id',
    label: 'title',
    stickyWhen: { pinned: true },
    type: collectionType<DocumentRecord>(),
  },
  selection: true,
  texts: { title: 'Documentos' },
})

const PinnedGalleryOnlyView = defineCollection({
  columns: [{ id: 'title', size: 320 }],
  key: 'gallery-documents',
  labels: { columns: { title: 'Título' }, sorts: { title: 'Título' } },
  layouts: { gallery: true },
  record: { key: 'id', label: 'title', type: collectionType<DocumentRecord>() },
  sorts: ['title'],
  texts: { title: 'Documentos' },
})

type PinnedDocumentsView = typeof PinnedDocumentsView

function PinnedTitleCell({ record }: CollectionCellProps<PinnedDocumentsView>) {
  return <span className="truncate font-medium">{record.title}</span>
}

function PinnedKindCell({ record }: CollectionCellProps<PinnedDocumentsView>) {
  return <span className="truncate">{kindOptionOf(record.kind).label}</span>
}

function PinnedDocumentCard({
  record,
}: CollectionRecordProps<PinnedDocumentsView>) {
  return (
    <Card render={<article aria-label={record.title} />}>
      <CardHeader>
        <CardTitle render={(heading) => <h3 {...heading} />}>
          {record.title}
        </CardTitle>
      </CardHeader>
    </Card>
  )
}

function PinnedPinnedStrip({
  records,
  state,
}: CollectionSlotProps<PinnedDocumentsView>) {
  if (state.layout !== 'gallery') return null
  return (
    <section aria-label="Fixados" data-slot="pinned-strip">
      {records
        .filter((record) => record.pinned)
        .map((record) => record.title)
        .join(', ')}
    </section>
  )
}

const PinnedDocumentsParts = defineCollectionParts(PinnedDocumentsView, {
  cells: { kind: PinnedKindCell, title: PinnedTitleCell },
  records: { gallery: PinnedDocumentCard },
  slots: { beforeRecords: PinnedPinnedStrip },
})

const PinnedGalleryOnlyParts = defineCollectionParts(PinnedGalleryOnlyView, {
  cells: {
    title: ({ record }: CollectionCellProps<typeof PinnedGalleryOnlyView>) => (
      <span>{record.title}</span>
    ),
  },
  records: {
    gallery: ({
      record,
    }: CollectionRecordProps<typeof PinnedGalleryOnlyView>) => (
      <Card render={<article aria-label={record.title} />} />
    ),
  },
})

type PinnedPinnedDocumentsProps = Omit<
  CollectionProps<PinnedDocumentsView>,
  'definition' | 'parts' | 'records'
>

function PinnedPinnedDocuments(props: PinnedPinnedDocumentsProps) {
  return (
    <div className="flex h-80 flex-col">
      <Collection
        locale="pt-BR"
        {...props}
        definition={PinnedDocumentsView}
        parts={PinnedDocumentsParts}
        records={initialDocuments}
      />
    </div>
  )
}

const PinnedPinnedTitles = initialDocuments
  .filter((record) => record.pinned)
  .map((record) => record.title)

const PinnedStickyBodyOf = (canvasElement: HTMLElement) =>
  canvasElement.querySelector<HTMLElement>(
    '[data-slot="data-table-sticky-rows"]',
  )

const PinnedFindStickyBody = (canvasElement: HTMLElement) =>
  waitFor(() => {
    const body = PinnedStickyBodyOf(canvasElement)
    if (!body) throw new Error('The pinned rows have no sticky body.')
    return body
  })

const PinnedSelectionBarOf = async (canvasElement: HTMLElement) =>
  within(
    await within(canvasElement).findByRole('toolbar', {
      name: 'Ações dos itens selecionados',
    }),
  )

const PinnedCheckboxOf = (canvasElement: HTMLElement, title: string) =>
  within(canvasElement).findByRole('checkbox', {
    name: new RegExp(title),
  })

const PinnedPinnedDocumentsStory = metaComponent<CollectionStoryArgs>(
  PinnedPinnedDocuments,
)

export const StickyRecordsStayUnderTheHeader: Story = {
  args: { onAction: fn(), onStateChange: fn() },
  render: (args) => <PinnedPinnedDocumentsStory {...args} />,
  play: async ({ canvasElement }) => {
    const stickyBody = await PinnedFindStickyBody(canvasElement)
    await expect(
      within(stickyBody)
        .getAllByRole('row')
        .map((row) =>
          PinnedPinnedTitles.find((title) => row.textContent?.includes(title)),
        ),
    ).toEqual(PinnedPinnedTitles)
    await expect(getComputedStyle(stickyBody).position).toBe('sticky')
    const viewport = canvasElement.querySelector<HTMLElement>(
      '[data-slot="data-table-viewport"]',
    )
    const header = canvasElement.querySelector<HTMLElement>(
      '[data-slot="table-header"]',
    )
    if (!viewport || !header) throw new Error('The table is missing.')
    viewport.scrollTop = viewport.scrollHeight
    await waitFor(() =>
      expect(Math.round(stickyBody.getBoundingClientRect().top)).toBe(
        Math.round(header.getBoundingClientRect().bottom),
      ),
    )
  },
}

export const SelectionActionsDrawNoRowMenu: Story = {
  args: { onAction: fn(), onStateChange: fn() },
  render: (args) => <PinnedPinnedDocumentsStory {...args} />,
  play: async ({ canvasElement }) => {
    await PinnedFindStickyBody(canvasElement)
    const [first] = initialDocuments
    await expect(
      within(canvasElement).queryByRole('button', {
        name: new RegExp(`Ações de ${first?.title}`),
      }),
    ).toBeNull()
    await expect(
      within(canvasElement).queryAllByRole('columnheader'),
    ).toHaveLength(3)
  },
}

export const SelectionBarFollowsTheWhenOfEachAction: Story = {
  args: { onAction: fn(), onStateChange: fn() },
  render: (args) => <PinnedPinnedDocumentsStory {...args} />,
  play: async ({ args, canvasElement }) => {
    const loose = initialDocuments.find((record) => !record.pinned)
    const pinned = initialDocuments.find((record) => record.pinned)
    if (!loose || !pinned)
      throw new Error('The story needs a pinned and an unpinned record.')
    await userEvent.click(await PinnedCheckboxOf(canvasElement, loose.title))
    const bar = await PinnedSelectionBarOf(canvasElement)
    await expect(bar.getByRole('button', { name: 'Desafixar' })).toBeDisabled()
    await userEvent.click(bar.getByRole('button', { name: 'Fixar' }))
    await expect(args.onAction).toHaveBeenLastCalledWith({
      action: 'pin',
      ids: [loose.id],
      type: 'run',
    })

    await userEvent.click(await PinnedCheckboxOf(canvasElement, loose.title))
    await userEvent.click(await PinnedCheckboxOf(canvasElement, pinned.title))
    await userEvent.click(
      (await PinnedSelectionBarOf(canvasElement)).getByRole('button', {
        name: 'Desafixar',
      }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      action: 'unpin',
      ids: [pinned.id],
      type: 'run',
    })
  },
}

export const SlotFollowsTheLayout: Story = {
  render: (args) => <PinnedPinnedDocumentsStory {...args} />,
  args: {
    ...{ onAction: fn(), onStateChange: fn() },
    defaultState: { layout: 'gallery' },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('region', { name: 'Fixados' })).toBeVisible()
    await expect(PinnedStickyBodyOf(canvasElement)).toBeNull()
  },
}

export const TableHidesTheGallerySlot: Story = {
  args: { onAction: fn(), onStateChange: fn() },
  render: (args) => <PinnedPinnedDocumentsStory {...args} />,
  play: async ({ canvasElement }) => {
    await PinnedFindStickyBody(canvasElement)
    await expect(
      within(canvasElement).queryByRole('region', { name: 'Fixados' }),
    ).toBeNull()
  },
}

export const SingleLayoutOffersNoLayoutMode: Story = {
  args: { onAction: fn(), onStateChange: fn() },
  render: () => (
    <Collection
      locale="pt-BR"
      definition={PinnedGalleryOnlyView}
      parts={PinnedGalleryOnlyParts}
      records={initialDocuments}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="gallery-view"]'),
    ).not.toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="data-table"]'),
    ).toBeNull()
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    )
    const menu = within(await screen.findByRole('menu'))
    await expect(menu.queryByText('Tabela')).toBeNull()
    await expect(menu.queryByText('Galeria')).toBeNull()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}

interface SubRecordsTask {
  readonly assignee: string
  readonly done: boolean
  readonly id: string
  readonly subtasks?: readonly SubRecordsTask[]
  readonly title: string
}

const SubRecordsAssignees = [
  'Ana Lima',
  'Marina Costa',
  'Paulo Reis',
  'Rui Matos',
]

const SubRecordsTasksDefinition = defineCollection({
  columns: [
    { grow: true, id: 'title', size: 320 },
    { id: 'assignee', size: 180 },
  ],
  defaults: { layout: 'datatable' },
  edits: ['assignee'],
  groupings: {
    assignee: { field: 'assignee', options: SubRecordsAssignees },
  },
  key: 'tasks',
  labels: {
    columns: { assignee: 'Responsável', title: 'Tarefa' },
    groupings: { assignee: 'Responsável' },
  },
  layouts: {
    datagrid: true,
    datatable: true,
    kanban: { groupBy: 'assignee' },
    list: true,
  },
  record: {
    key: 'id',
    label: 'title',
    subRecords: {
      completed: 'done',
      create: { fields: [{ id: 'assignee' }] },
      field: 'subtasks',
      hideable: true,
    },
    type: collectionType<SubRecordsTask>(),
  },
  selection: true,
  texts: {
    expandRecord: 'Expandir subtarefas de {label}',
    collapseRecord: 'Recolher subtarefas de {label}',
    addSubRecord: 'Adicionar subtarefa',
    createSubRecord: 'Criar subtarefa',
    newSubRecord: 'Nova subtarefa',
    showSubRecords: 'Mostrar subtarefas',
    subRecordTitle: 'Título da subtarefa',
    subRecordsOf: 'Subtarefas de {label}',
    title: 'Fila de tarefas',
    viewSubRecords: 'Ver subtarefas',
  },
})

type SubRecordsTaskCellProps = CollectionCellProps<
  typeof SubRecordsTasksDefinition
>

function SubRecordsTitleCell({ record }: SubRecordsTaskCellProps) {
  return <span className="truncate font-medium">{record.title}</span>
}

function SubRecordsAssigneeCell({
  labels,
  record,
  report,
}: SubRecordsTaskCellProps) {
  return (
    <Select
      onValueChange={(value) => {
        if (value !== null) {
          report({ field: 'assignee', id: record.id, type: 'edit', value })
        }
      }}
      value={record.assignee}
    >
      <SelectTrigger aria-label={labels.columns.assignee} size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {SubRecordsAssignees.map((assignee) => (
          <SelectItem key={assignee} value={assignee}>
            {assignee}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  )
}

type SubRecordsTaskRecordProps = CollectionRecordProps<
  typeof SubRecordsTasksDefinition
>

function SubRecordsTaskRow({
  fields,
  onSelectedChange,
  record,
  report,
  selectable,
  selected,
}: SubRecordsTaskRecordProps) {
  return (
    <ListRow selected={selected}>
      <ListRowSelect
        aria-label={`Selecionar ${record.title}`}
        checked={selected}
        disabled={!selectable}
        onCheckedChange={(checked) => onSelectedChange?.(checked === true)}
      />
      <ListRowExpandToggle />
      <ListRowBody>
        <ListRowTitle>
          <ListRowOpenTrigger
            onClick={() => report({ id: record.id, type: 'open' })}
          >
            {record.title}
          </ListRowOpenTrigger>
        </ListRowTitle>
      </ListRowBody>
      <ListRowTrailing>{fields}</ListRowTrailing>
    </ListRow>
  )
}

function SubRecordsTaskCard({
  record,
  report,
  subRecords,
}: SubRecordsTaskRecordProps) {
  return (
    <KanbanCard interactive>
      <KanbanCardOpenTrigger
        aria-label={record.title}
        onClick={() => report({ id: record.id, type: 'open' })}
      />
      <KanbanCardHeader>
        <KanbanCardTitle>{record.title}</KanbanCardTitle>
      </KanbanCardHeader>
      {subRecords ? <KanbanCardFooter>{subRecords}</KanbanCardFooter> : null}
    </KanbanCard>
  )
}

const SubRecordsTasksParts = defineCollectionParts(SubRecordsTasksDefinition, {
  cells: { assignee: SubRecordsAssigneeCell, title: SubRecordsTitleCell },
  records: { kanban: SubRecordsTaskCard, list: SubRecordsTaskRow },
})

const SubRecordsTaskRows: readonly SubRecordsTask[] = [
  {
    assignee: 'Ana Lima',
    done: false,
    id: 't1',
    subtasks: [
      {
        assignee: 'Rui Matos',
        done: true,
        id: 't1-1',
        title: 'Revisar textos',
      },
      {
        assignee: 'Ana Lima',
        done: false,
        id: 't1-2',
        title: 'Publicar páginas',
      },
    ],
    title: 'Lançar o site',
  },
  {
    assignee: 'Paulo Reis',
    done: false,
    id: 't2',
    title: 'Fechar o orçamento',
  },
  {
    assignee: 'Marina Costa',
    done: false,
    id: 't3',
    subtasks: [
      {
        assignee: 'Marina Costa',
        done: false,
        id: 't3-1',
        title: 'Listar fornecedores',
      },
    ],
    title: 'Trocar o fornecedor',
  },
]

type SubRecordsTasksProps = CollectionProps<typeof SubRecordsTasksDefinition>

function SubRecordsTasks(
  props: Omit<SubRecordsTasksProps, 'definition' | 'parts' | 'records'>,
) {
  return (
    <Collection
      locale="pt-BR"
      {...props}
      definition={SubRecordsTasksDefinition}
      parts={SubRecordsTasksParts}
      records={SubRecordsTaskRows}
    />
  )
}

const SubRecordsLabels = ptBRVocabularyLabels
const SubRecordsOnAction = fn()
const SubRecordsOnStateChange = fn()

const SubRecordsClearReports = () => {
  SubRecordsOnAction.mockClear()
  SubRecordsOnStateChange.mockClear()
}

const SubRecordsStartsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const SubRecordsTableOf = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('table', {
      name: SubRecordsTasksDefinition.texts.title,
    }),
  )

const SubRecordsExpandLabel = (title: string) =>
  SubRecordsTasksDefinition.texts.expandRecord.replace('{label}', title)

const SubRecordsCollapseLabel = (title: string) =>
  SubRecordsTasksDefinition.texts.collapseRecord.replace('{label}', title)

const SubRecordsRowOf = (table: HTMLElement, title: string) => {
  const row = within(table)
    .getAllByRole('row')
    .find((candidate) => within(candidate).queryByText(title) !== null)
  if (row === undefined) throw new Error(`no row for ${title}`)
  return row
}

const SubRecordsTasksStory = metaComponent<CollectionStoryArgs>(SubRecordsTasks)

export const SubRecordsDefault: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
}

export const SubRecordsDataGrid: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
  args: { defaultState: { layout: 'datagrid' } },
}

export const ExpandReportsOneChange: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
  args: {
    onAction: SubRecordsOnAction,
    onStateChange: SubRecordsOnStateChange,
  },
  play: async ({ canvasElement }) => {
    SubRecordsClearReports()
    const table = await SubRecordsTableOf(canvasElement)
    await expect(within(table).queryByText('Revisar textos')).toBeNull()
    await expect(
      within(SubRecordsRowOf(table, 'Fechar o orçamento')).queryByRole(
        'button',
        {
          name: SubRecordsExpandLabel('Fechar o orçamento'),
        },
      ),
    ).toBeNull()

    const toggle = within(table).getByRole('button', {
      name: SubRecordsExpandLabel('Lançar o site'),
    })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(toggle)

    await expect(SubRecordsOnStateChange).toHaveBeenCalledTimes(1)
    await expect(SubRecordsOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: ['t1'] }),
      { expanded: true, id: 't1', type: 'expand' },
    )
    await expect(SubRecordsOnAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(within(table).getByText('Revisar textos')).toBeVisible(),
    )
    await expect(
      within(table).getByRole('button', {
        name: SubRecordsCollapseLabel('Lançar o site'),
      }),
    ).toHaveAttribute('aria-expanded', 'true')
    await expect(
      within(SubRecordsRowOf(table, 'Revisar textos')).getByRole('checkbox'),
    ).toHaveAttribute('aria-disabled', 'true')
    await expect(
      within(SubRecordsRowOf(table, 'Lançar o site')).getByRole('checkbox'),
    ).not.toHaveAttribute('aria-disabled')
  },
}

export const ShowSubRecordsReportsOneChange: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
  args: {
    defaultState: { expandedIds: ['t1'] },
    onAction: SubRecordsOnAction,
    onStateChange: SubRecordsOnStateChange,
  },
  play: async ({ canvasElement }) => {
    SubRecordsClearReports()
    const table = await SubRecordsTableOf(canvasElement)
    await waitFor(() =>
      expect(within(table).getByText('Revisar textos')).toBeVisible(),
    )
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: SubRecordsStartsWith(SubRecordsLabels.viewSettings.display),
      }),
    )
    const menu = within(await screen.findByRole('menu'))
    const toggle = menu.getByRole('menuitemcheckbox', {
      name: SubRecordsTasksDefinition.texts.showSubRecords,
    })
    await expect(toggle).toBeChecked()
    await userEvent.click(toggle)

    await expect(SubRecordsOnStateChange).toHaveBeenCalledTimes(1)
    await expect(SubRecordsOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: ['t1'], showSubRecords: false }),
      { showSubRecords: false, type: 'showSubRecords' },
    )
    await expect(SubRecordsOnAction).not.toHaveBeenCalled()
    await userEvent.keyboard('{Escape}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await waitFor(() =>
      expect(within(table).queryByText('Revisar textos')).toBeNull(),
    )
    await expect(
      within(table).queryByRole('button', {
        name: SubRecordsCollapseLabel('Lançar o site'),
      }),
    ).toBeNull()
  },
}

export const ExpandInTheDataGrid: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
  args: {
    defaultState: { layout: 'datagrid' },
    onAction: SubRecordsOnAction,
    onStateChange: SubRecordsOnStateChange,
  },
  play: async ({ canvasElement }) => {
    SubRecordsClearReports()
    const grid = await waitFor(() =>
      within(canvasElement).getByRole('treegrid', {
        name: SubRecordsTasksDefinition.texts.title,
      }),
    )
    await userEvent.click(
      within(grid).getByRole('button', {
        name: SubRecordsExpandLabel('Trocar o fornecedor'),
      }),
    )
    await expect(SubRecordsOnStateChange).toHaveBeenCalledTimes(1)
    await expect(SubRecordsOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: ['t3'] }),
      { expanded: true, id: 't3', type: 'expand' },
    )
    await expect(SubRecordsOnAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(within(grid).getByText('Listar fornecedores')).toBeVisible(),
    )
  },
}

const SubRecordsListOf = (container: HTMLElement) =>
  waitFor(() => {
    const list = container.querySelector<HTMLElement>('[data-slot="list-view"]')
    if (list === null) throw new Error('no list')
    return list
  })

const SubRecordsArticleOf = (container: HTMLElement, title: string) => {
  const article = within(container)
    .getAllByRole('article')
    .find((candidate) => within(candidate).queryByText(title) !== null)
  if (article === undefined) throw new Error(`no article for ${title}`)
  return article
}

export const SubRecordsList: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
  args: { defaultState: { layout: 'list' } },
}

export const ExpandInTheList: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
  args: {
    defaultState: { layout: 'list' },
    onAction: SubRecordsOnAction,
    onStateChange: SubRecordsOnStateChange,
  },
  play: async ({ canvasElement }) => {
    SubRecordsClearReports()
    const list = await SubRecordsListOf(canvasElement)
    await waitFor(() =>
      expect(within(list).getByText('Lançar o site')).toBeVisible(),
    )
    await expect(within(list).queryByText('Revisar textos')).toBeNull()
    await expect(
      within(SubRecordsArticleOf(list, 'Fechar o orçamento')).queryByRole(
        'button',
        {
          name: SubRecordsExpandLabel('Fechar o orçamento'),
        },
      ),
    ).toBeNull()

    const toggle = within(list).getByRole('button', {
      name: SubRecordsExpandLabel('Lançar o site'),
    })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(toggle)

    await expect(SubRecordsOnStateChange).toHaveBeenCalledTimes(1)
    await expect(SubRecordsOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: ['t1'] }),
      { expanded: true, id: 't1', type: 'expand' },
    )
    await expect(SubRecordsOnAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(within(list).getByText('Revisar textos')).toBeVisible(),
    )
    await expect(
      within(list).getByRole('button', {
        name: SubRecordsCollapseLabel('Lançar o site'),
      }),
    ).toHaveAttribute('aria-expanded', 'true')
    await expect(
      within(SubRecordsArticleOf(list, 'Revisar textos')).getByRole('checkbox'),
    ).toHaveAttribute('aria-disabled', 'true')
    await expect(
      within(SubRecordsArticleOf(list, 'Lançar o site')).getByRole('checkbox'),
    ).not.toHaveAttribute('aria-disabled')

    SubRecordsOnStateChange.mockClear()
    await userEvent.click(
      within(list).getByRole('button', {
        name: SubRecordsCollapseLabel('Lançar o site'),
      }),
    )
    await expect(SubRecordsOnStateChange).toHaveBeenCalledTimes(1)
    await expect(SubRecordsOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedIds: [] }),
      { expanded: false, id: 't1', type: 'expand' },
    )
    await waitFor(() =>
      expect(within(list).queryByText('Revisar textos')).toBeNull(),
    )
  },
}

export const SubRecordsKanban: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
  args: { defaultState: { layout: 'kanban' } },
}

const SubRecordsSubRecordsLabel = (title: string) =>
  SubRecordsTasksDefinition.texts.subRecordsOf.replace('{label}', title)

const SubRecordsOpenSubRecordsMenu = async (canvasElement: HTMLElement) => {
  const card = await waitFor(() =>
    SubRecordsArticleOf(canvasElement, 'Lançar o site'),
  )
  await userEvent.click(
    within(card).getByRole('button', {
      name: SubRecordsSubRecordsLabel('Lançar o site'),
    }),
  )
  return within(await screen.findByRole('menu'))
}

export const KanbanSubRecordsMenu: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
  args: {
    defaultState: { layout: 'kanban' },
    onAction: SubRecordsOnAction,
    onStateChange: SubRecordsOnStateChange,
  },
  play: async ({ canvasElement }) => {
    SubRecordsClearReports()
    const card = await waitFor(() =>
      SubRecordsArticleOf(canvasElement, 'Lançar o site'),
    )
    const count = within(card).getByRole('button', {
      name: SubRecordsSubRecordsLabel('Lançar o site'),
    })
    await expect(count).toHaveTextContent('1/2')
    await expect(within(card).queryByText('Revisar textos')).toBeNull()
    await expect(
      within(
        SubRecordsArticleOf(canvasElement, 'Fechar o orçamento'),
      ).getByRole('button', {
        name: SubRecordsSubRecordsLabel('Fechar o orçamento'),
      }),
    ).toHaveTextContent('0/0')

    await userEvent.click(count)
    const menu = within(await screen.findByRole('menu'))
    await expect(menu.getAllByRole('menuitem')).toHaveLength(2)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(SubRecordsOnAction).not.toHaveBeenCalled()
    await expect(SubRecordsOnStateChange).not.toHaveBeenCalled()
  },
}

export const KanbanCreatesSubRecord: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
  args: {
    defaultState: { layout: 'kanban' },
    onAction: SubRecordsOnAction,
    onStateChange: SubRecordsOnStateChange,
  },
  play: async ({ canvasElement }) => {
    SubRecordsClearReports()
    const menu = await SubRecordsOpenSubRecordsMenu(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: SubRecordsTasksDefinition.texts.createSubRecord,
      }),
    )
    const dialog = within(
      await screen.findByRole('dialog', {
        name: SubRecordsTasksDefinition.texts.newSubRecord,
      }),
    )
    await expect(dialog.getByText('Lançar o site')).toBeInTheDocument()
    const submit = dialog.getByRole('button', {
      name: SubRecordsTasksDefinition.texts.createSubRecord,
    })
    await expect(submit).toBeDisabled()
    await userEvent.type(
      dialog.getByRole('textbox', {
        name: SubRecordsTasksDefinition.texts.subRecordTitle,
      }),
      'Testar formulário',
    )
    const assignee = dialog.getByRole('combobox', {
      name: SubRecordsTasksDefinition.labels.columns.assignee,
    })
    await expect(assignee).toHaveTextContent('Ana Lima')
    await userEvent.click(assignee)
    await userEvent.click(
      await screen.findByRole('option', { name: 'Rui Matos' }),
    )
    await waitFor(() => expect(assignee).toHaveTextContent('Rui Matos'))
    await expect(SubRecordsOnAction).not.toHaveBeenCalled()

    await userEvent.click(submit)
    await expect(SubRecordsOnAction).toHaveBeenCalledTimes(1)
    await expect(SubRecordsOnAction).toHaveBeenCalledWith({
      parentId: 't1',
      title: 'Testar formulário',
      type: 'createSubRecord',
      values: { assignee: 'Rui Matos' },
    })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(SubRecordsOnStateChange).not.toHaveBeenCalled()
  },
}

export const KanbanCancelsSubRecord: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
  args: {
    defaultState: { layout: 'kanban' },
    onAction: SubRecordsOnAction,
    onStateChange: SubRecordsOnStateChange,
  },
  play: async ({ canvasElement }) => {
    SubRecordsClearReports()
    const menu = await SubRecordsOpenSubRecordsMenu(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: SubRecordsTasksDefinition.texts.createSubRecord,
      }),
    )
    const dialog = within(await screen.findByRole('dialog'))
    await userEvent.type(
      dialog.getByRole('textbox', {
        name: SubRecordsTasksDefinition.texts.subRecordTitle,
      }),
      'Rascunho',
    )
    await userEvent.click(
      dialog.getByRole('button', { name: SubRecordsLabels.collection.cancel }),
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(SubRecordsOnAction).not.toHaveBeenCalled()
    await expect(SubRecordsOnStateChange).not.toHaveBeenCalled()
  },
}

export const KanbanSubRecordsChecklist: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
  args: {
    defaultState: { layout: 'kanban' },
    onAction: SubRecordsOnAction,
    onStateChange: SubRecordsOnStateChange,
  },
  play: async ({ canvasElement }) => {
    SubRecordsClearReports()
    const menu = await SubRecordsOpenSubRecordsMenu(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: SubRecordsTasksDefinition.texts.viewSubRecords,
      }),
    )
    const dialog = within(
      await screen.findByRole('dialog', { name: 'Lançar o site' }),
    )
    const checklist = within(
      dialog.getByRole('region', {
        name: SubRecordsSubRecordsLabel('Lançar o site'),
      }),
    )
    await expect(
      checklist.getByRole('checkbox', { name: 'Revisar textos' }),
    ).toBeChecked()
    await waitFor(() =>
      expect(
        checklist.getByPlaceholderText(
          SubRecordsTasksDefinition.texts.addSubRecord,
        ),
      ).toBeVisible(),
    )
    const pending = checklist.getByRole('checkbox', {
      name: 'Publicar páginas',
    })
    await expect(pending).not.toBeChecked()
    await userEvent.click(pending)

    await expect(SubRecordsOnAction).toHaveBeenCalledTimes(1)
    await expect(SubRecordsOnAction).toHaveBeenCalledWith({
      field: 'done',
      id: 't1-2',
      type: 'edit',
      value: true,
    })

    SubRecordsOnAction.mockClear()
    await userEvent.type(
      checklist.getByPlaceholderText(
        SubRecordsTasksDefinition.texts.addSubRecord,
      ),
      'Avisar o time{Enter}',
    )
    await expect(SubRecordsOnAction).toHaveBeenCalledTimes(1)
    await expect(SubRecordsOnAction).toHaveBeenCalledWith({
      completed: false,
      parentId: 't1',
      title: 'Avisar o time',
      type: 'createSubRecord',
    })
    await expect(screen.getByRole('dialog')).toBeVisible()
    await expect(SubRecordsOnStateChange).not.toHaveBeenCalled()
    const [close] = dialog.getAllByRole('button', {
      name: SubRecordsLabels.collection.close,
    })
    await userEvent.click(close)
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const KanbanHidesSubRecords: Story = {
  render: (args) => <SubRecordsTasksStory {...args} />,
  args: {
    defaultState: {
      expandedIds: ['t1'],
      layout: 'kanban',
      showSubRecords: false,
    },
  },
  play: async ({ canvasElement }) => {
    const card = await waitFor(() =>
      SubRecordsArticleOf(canvasElement, 'Lançar o site'),
    )
    await expect(
      within(card).queryByRole('button', {
        name: SubRecordsSubRecordsLabel('Lançar o site'),
      }),
    ).toBeNull()
  },
}

interface HeaderSortCampaign {
  readonly channel: string
  readonly id: string
  readonly name: string
  readonly spend: number
}

const HeaderSortCampaignsView = defineCollection({
  columns: [
    { grow: true, id: 'name', size: 260, sort: 'name' },
    { id: 'channel', size: 160 },
    { align: 'end', id: 'spend', size: 160, sort: 'spend' },
  ],
  defaults: { sort: { direction: 'desc', id: 'spend' } },
  key: 'campaigns',
  labels: {
    columns: { channel: 'Canal', name: 'Campanha', spend: 'Investimento' },
    sorts: { name: 'Campanha', spend: 'Investimento' },
  },
  layouts: { datatable: true },
  record: {
    key: 'id',
    label: 'name',
    type: collectionType<HeaderSortCampaign>(),
  },
  sorts: ['name', 'spend'],
  texts: { title: 'Campanhas' },
})

type HeaderSortCampaignCellProps = CollectionCellProps<
  typeof HeaderSortCampaignsView
>

function HeaderSortNameCell({ record }: HeaderSortCampaignCellProps) {
  return <span className="truncate font-medium">{record.name}</span>
}

function HeaderSortChannelCell({ record }: HeaderSortCampaignCellProps) {
  return <span className="truncate">{record.channel}</span>
}

function HeaderSortSpendCell({ locale, record }: HeaderSortCampaignCellProps) {
  return (
    <span className="tabular-nums">
      {new Intl.NumberFormat(locale, {
        currency: 'BRL',
        style: 'currency',
      }).format(record.spend)}
    </span>
  )
}

const HeaderSortCampaignsParts = defineCollectionParts(
  HeaderSortCampaignsView,
  {
    cells: {
      channel: HeaderSortChannelCell,
      name: HeaderSortNameCell,
      spend: HeaderSortSpendCell,
    },
  },
)

const HeaderSortCampaignRows: readonly HeaderSortCampaign[] = [
  { channel: 'Busca', id: 'c1', name: 'Black Friday', spend: 18_400 },
  { channel: 'Social', id: 'c2', name: 'Aniversário da marca', spend: 7_250 },
  { channel: 'E-mail', id: 'c3', name: 'Carrinho abandonado', spend: 1_980 },
  { channel: 'Display', id: 'c4', name: 'Volta às aulas', spend: 12_600 },
]

type HeaderSortCampaignsState = CollectionStateOf<
  typeof HeaderSortCampaignsView
>
type HeaderSortCampaignsProps = CollectionProps<typeof HeaderSortCampaignsView>

function HeaderSortSortedCampaigns(
  sort: HeaderSortCampaignsState['sort'],
): readonly HeaderSortCampaign[] {
  if (sort === null) return HeaderSortCampaignRows
  const factor = sort.direction === 'asc' ? 1 : -1
  return [...HeaderSortCampaignRows].sort((a, b) =>
    sort.id === 'name'
      ? a.name.localeCompare(b.name, 'pt-BR') * factor
      : (a.spend - b.spend) * factor,
  )
}

function HeaderSortCampaigns(
  props: Omit<
    HeaderSortCampaignsProps,
    'definition' | 'parts' | 'records' | 'state'
  >,
) {
  const [state, setState] = useState(() =>
    initialCollectionState(HeaderSortCampaignsView),
  )
  const records = useMemo(
    () => HeaderSortSortedCampaigns(state.sort),
    [state.sort],
  )
  return (
    <Collection
      locale="pt-BR"
      {...props}
      definition={HeaderSortCampaignsView}
      onStateChange={(next, change) => {
        setState(next)
        props.onStateChange?.(next, change)
      }}
      parts={HeaderSortCampaignsParts}
      records={records}
      state={state}
    />
  )
}

const HeaderSortOnAction = fn()
const HeaderSortOnStateChange = fn()

const HeaderSortClearReports = () => {
  HeaderSortOnAction.mockClear()
  HeaderSortOnStateChange.mockClear()
}

const HeaderSortTableOf = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('table', {
      name: HeaderSortCampaignsView.texts.title,
    }),
  )

const HeaderSortHeaderOf = (table: HTMLElement, label: string) =>
  within(table).getByRole('columnheader', { name: label })

const HeaderSortFirstCampaign = (table: HTMLElement) =>
  within(table).getAllByRole('row')[1]?.textContent ?? ''

const HeaderSortCampaignsStory =
  metaComponent<CollectionStoryArgs>(HeaderSortCampaigns)

export const HeaderSortDefault: Story = {
  render: (args) => <HeaderSortCampaignsStory {...args} />,
}

export const HeaderClickReportsOneSort: Story = {
  render: (args) => <HeaderSortCampaignsStory {...args} />,
  args: {
    onAction: HeaderSortOnAction,
    onStateChange: HeaderSortOnStateChange,
  },
  play: async ({ canvasElement }) => {
    HeaderSortClearReports()
    const table = await HeaderSortTableOf(canvasElement)
    const { name, spend } = HeaderSortCampaignsView.labels.columns
    await expect(HeaderSortHeaderOf(table, spend)).toHaveAttribute(
      'aria-sort',
      'descending',
    )
    await expect(HeaderSortHeaderOf(table, name)).not.toHaveAttribute(
      'aria-sort',
    )
    await expect(
      within(table).queryByRole('columnheader', {
        name: HeaderSortCampaignsView.labels.columns.channel,
      }),
    ).not.toBeNull()

    await userEvent.click(
      within(HeaderSortHeaderOf(table, name)).getByRole('button', { name }),
    )
    await expect(HeaderSortOnStateChange).toHaveBeenCalledTimes(1)
    await expect(HeaderSortOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        sort: { direction: 'asc', id: 'name' },
      }),
      { sort: { direction: 'asc', id: 'name' }, type: 'sort' },
    )
    await expect(HeaderSortOnAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(HeaderSortHeaderOf(table, name)).toHaveAttribute(
        'aria-sort',
        'ascending',
      ),
    )
    await expect(HeaderSortHeaderOf(table, spend)).not.toHaveAttribute(
      'aria-sort',
    )
    await expect(HeaderSortFirstCampaign(table)).toContain(
      'Aniversário da marca',
    )
  },
}

export const SortedHeaderFlipsTheDirection: Story = {
  render: (args) => <HeaderSortCampaignsStory {...args} />,
  args: {
    onAction: HeaderSortOnAction,
    onStateChange: HeaderSortOnStateChange,
  },
  play: async ({ canvasElement }) => {
    HeaderSortClearReports()
    const table = await HeaderSortTableOf(canvasElement)
    const { spend } = HeaderSortCampaignsView.labels.columns
    await expect(HeaderSortFirstCampaign(table)).toContain('Black Friday')
    await userEvent.click(
      within(HeaderSortHeaderOf(table, spend)).getByRole('button', {
        name: spend,
      }),
    )
    await expect(HeaderSortOnStateChange).toHaveBeenCalledTimes(1)
    await expect(HeaderSortOnStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'spend' } }),
      { sort: { direction: 'asc', id: 'spend' }, type: 'sort' },
    )
    await expect(HeaderSortOnAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(HeaderSortHeaderOf(table, spend)).toHaveAttribute(
        'aria-sort',
        'ascending',
      ),
    )
    await expect(HeaderSortFirstCampaign(table)).toContain(
      'Carrinho abandonado',
    )
  },
}
