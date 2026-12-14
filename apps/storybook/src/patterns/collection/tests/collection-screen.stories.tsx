import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  type CalendarDate,
  type CalendarRecordSchedule,
  type CalendarViewMode,
  Collection,
  type CollectionProps,
  defineCollection,
  defineCollectionParts,
  fromZonedDateTime,
  initialCollectionState,
  toZonedDateTime,
} from '@tc96/patterns'
import {
  enVocabularyLabels,
  ptBRVocabularyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  boardParts,
  boardView,
  type Entry,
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
} from './collection-test-fixtures.tsx'

type EntriesViewProps = CollectionProps<typeof entriesView>

const meta = {
  args: {
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesView,
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
  },
  component: metaComponent<EntriesViewProps>(Collection),
  parameters: { docs: { source: { inlineLimit: 300 } }, layout: 'padded' },
  render: (args) => <Collection {...args} />,
  tags: ['!dev', '!autodocs'],
  title: 'Patterns/Collection/Tests/View',
} satisfies Meta<EntriesViewProps>

export default meta

type Story = StoryObj<typeof meta>

export const Loading: Story = {
  args: { pending: true, records: [] },
}

export const Empty: Story = {
  args: { records: [] },
}

// biome-ignore lint/suspicious/noShadowRestrictedNames: the export name is the story id `patterns-collectionview--error`
export const Error: Story = {
  args: { error: true },
}

export const SavedViews: Story = {
  args: {
    defaultState: { savedViewId: 'legal-open' },
    savedViewModified: true,
    savedViews: savedEntryViews,
  },
}

export const Grouped: Story = {
  args: { defaultState: { groupBy: 'area' }, records: groupedEntries },
}

const layoutsProps = {
  catalogs: entryCatalogs,
  counts: entryCounts,
  records: entries,
}

export const List: Story = {
  render: () => (
    <Collection
      {...layoutsProps}
      defaultState={{ layout: 'list' }}
      definition={layoutsView}
      parts={layoutsParts}
    />
  ),
}

export const Gallery: Story = {
  render: () => (
    <Collection
      {...layoutsProps}
      defaultState={{ layout: 'gallery' }}
      definition={layoutsView}
      parts={layoutsParts}
    />
  ),
}

type BoardViewProps = CollectionProps<typeof boardView>

function MovingBoard(
  props: Omit<BoardViewProps, 'definition' | 'parts' | 'records'>,
) {
  const [records, setRecords] = useState<Entry[]>(entries)
  return (
    <Collection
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

export const Kanban: Story = {
  render: () => <MovingBoard defaultState={{ layout: 'kanban' }} />,
}

export const GroupedList: Story = {
  render: () => (
    <Collection
      catalogs={entryCatalogs}
      defaultState={{ groupBy: 'area', layout: 'list' }}
      definition={boardView}
      parts={boardParts}
      records={entries}
    />
  ),
}

type ScheduleViewProps = CollectionProps<typeof scheduleView, ScheduleOptions>

const scheduleTimeZone = 'America/Sao_Paulo'
const decemberDay = (day: number): CalendarDate => ({
  day,
  month: 12,
  year: 2026,
})
const dayStart = (date: CalendarDate) =>
  fromZonedDateTime({ date, minutes: 0 }, scheduleTimeZone)
const scheduleAnchor = fromZonedDateTime(
  { date: decemberDay(15), minutes: 720 },
  scheduleTimeZone,
)
const scheduleOf = (entry: Entry): CalendarRecordSchedule | null =>
  entry.due === null
    ? null
    : { end: null, isAllDay: true, start: dayStart(entry.due) }

function ReschedulingCalendar(
  props: Omit<
    ScheduleViewProps,
    'calendar' | 'definition' | 'parts' | 'records'
  >,
) {
  const [records, setRecords] = useState<Entry[]>(entries)
  const [period, setPeriod] = useState<CalendarViewMode>('month')
  return (
    <div className="flex h-[40rem] flex-col">
      <Collection
        catalogs={entryCatalogs}
        timeZone={scheduleTimeZone}
        {...props}
        calendar={{
          anchor: scheduleAnchor,
          getRecordSchedule: scheduleOf,
          mode: period,
          now: scheduleAnchor,
        }}
        definition={scheduleView}
        onAction={(action) => {
          props.onAction?.(action)
          if (action.type !== 'event') return
          const { recordKey, start } = action.payload
          const due = toZonedDateTime(start, scheduleTimeZone).date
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

export const Calendar: Story = {
  render: () => <ReschedulingCalendar defaultState={{ layout: 'calendar' }} />,
}

export const CalendarToolbarSlots: Story = {
  render: () => <ReschedulingCalendar defaultState={{ layout: 'calendar' }} />,
  tags: ['!dev', '!autodocs'],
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

const labels = ptBRVocabularyLabels
const englishLabels = enVocabularyLabels

const onStateChange = fn()
const onAction = fn()

const clearReports = () => {
  onStateChange.mockClear()
  onAction.mockClear()
}

const fill = (template: string, values: Record<string, number | string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''))

const startsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const titleOf = (id: string) => {
  const entry = entries.find((candidate) => candidate.id === id)
  if (!entry) throw new globalThis.Error(`The fixture has no entry ${id}.`)
  return entry.title
}

const areaLabelOf = (id: string) => {
  const area = entryCatalogs.areas.find((candidate) => candidate.id === id)
  if (!area) throw new globalThis.Error(`The fixture has no area ${id}.`)
  return area.label
}

const selectBoxOf = (container: HTMLElement, id: string) =>
  within(container).getByRole('checkbox', {
    name: startsWith(
      fill(labels.collection.selectRecord, { label: titleOf(id) }),
    ),
  })

const closeMenus = async () => {
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const openDisplay = async (container: HTMLElement) => {
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  await userEvent.click(
    within(container).getByRole('button', {
      name: startsWith(labels.viewSettings.display),
    }),
  )
  return within(await screen.findByRole('menu'))
}

const chooseInDisplay = async (
  container: HTMLElement,
  item: string,
  option: string,
  role: 'menuitemcheckbox' | 'menuitemradio' = 'menuitemradio',
) => {
  const menu = await openDisplay(container)
  await userEvent.click(menu.getByRole('menuitem', { name: startsWith(item) }))
  await userEvent.click(
    await screen.findByRole(role, { name: startsWith(option) }),
  )
}

const openViews = async (container: HTMLElement, current: string) => {
  await userEvent.click(
    within(container).getByRole('button', { name: startsWith(current) }),
  )
  const dialog = await screen.findByRole('dialog')
  await waitFor(() => expect(dialog).toBeVisible())
  return within(dialog)
}

const expectViewsClosed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

const rowsOf = (container: HTMLElement) =>
  Array.from(within(container).getByRole('table').querySelectorAll('tbody tr'))

const closeViews = async () => {
  await userEvent.keyboard('{Escape}')
  await expectViewsClosed()
}

const openViewOptions = async (
  views: Awaited<ReturnType<typeof openViews>>,
  savedView: string,
) => {
  await userEvent.click(
    views.getByRole('button', {
      name: fill(labels.viewSwitcher.options, { label: savedView }),
    }),
  )
  return within(await screen.findByRole('menu'))
}

const updatePrefix = startsWith(labels.viewSwitcher.update.split('{label}')[0])

const optionsPrefix = startsWith(
  labels.viewSwitcher.options.split('{label}')[0],
)

type SavedViewList = NonNullable<EntriesViewProps['savedViews']>

const createdView = { id: 'created', label: 'Minha visualização' }
const renamedLabel = 'Renomeada'

function SavedViewsHarness(props: EntriesViewProps) {
  const [savedViews, setSavedViews] = useState<SavedViewList>(
    props.savedViews ?? [],
  )
  return (
    <Collection
      {...props}
      onAction={(action) => {
        props.onAction?.(action)
        if (action.type !== 'savedView') return
        setSavedViews((current) => {
          if (action.operation === 'create') return [...current, createdView]
          if (action.operation === 'rename')
            return current.map((view) =>
              view.id === action.savedViewId
                ? { ...view, label: renamedLabel }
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

const scopedView = defineCollection({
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

const scopedParts = defineCollectionParts(scopedView, {
  cells: entriesParts.cells,
  icons: entriesParts.icons,
})

const titledView = (title: string) =>
  defineCollection({
    ...entriesView,
    texts: { ...entriesView.texts, title },
  })

const pagedArgs = { pageCount: 3, pageSize: 8, total: 24 }

export const Sort: Story = {
  tags: ['!dev', '!autodocs'],
  args: { ...pagedArgs, defaultState: { page: 2 }, onAction, onStateChange },
  play: async ({ canvasElement }) => {
    clearReports()
    await chooseInDisplay(
      canvasElement,
      labels.viewSettings.sortBy,
      entriesView.labels.sorts.oldest,
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        sort: { direction: 'asc', id: 'oldest' },
      }),
      { sort: { direction: 'asc', id: 'oldest' }, type: 'sort' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await closeMenus()
    await expect(onStateChange).toHaveBeenCalledTimes(1)
  },
}

export const SortDirection: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange },
  play: async ({ canvasElement }) => {
    clearReports()
    const menu = await openDisplay(canvasElement)
    const descending = menu.getByRole('menuitemcheckbox', {
      name: labels.viewSettings.sortDescending,
    })
    await expect(descending).toBeChecked()
    await userEvent.click(descending)
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'newest' } }),
      { sort: { direction: 'asc', id: 'newest' }, type: 'sort' },
    )
    await expect(descending).not.toBeChecked()
    await expect(onAction).not.toHaveBeenCalled()
    await closeMenus()
  },
}

export const DisplaySections: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const menu = await openDisplay(canvasElement)
    await expect(
      menu.getByRole('group', { name: labels.viewSettings.organizeBy }),
    ).toBeVisible()
    await expect(
      menu.queryByRole('group', { name: labels.viewSettings.display }),
    ).toBeNull()
    await closeMenus()
  },
}

export const Filter: Story = {
  tags: ['!dev', '!autodocs'],
  args: { ...pagedArgs, defaultState: { page: 2 }, onAction, onStateChange },
  play: async ({ canvasElement }) => {
    clearReports()
    const rowTexts = () => rowsOf(canvasElement).map((row) => row.textContent)
    const before = rowTexts()
    await expect(before).toHaveLength(entries.length)
    await chooseInDisplay(
      canvasElement,
      entriesView.labels.filters.read,
      entriesView.labels.options.read.unread,
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ filters: { read: 'unread' }, page: 1 }),
      { filter: 'read', type: 'filter', value: 'unread' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await closeMenus()
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(rowTexts()).toEqual(before)

    clearReports()
    await chooseInDisplay(
      canvasElement,
      entriesView.labels.filters.area,
      areaLabelOf('legal'),
      'menuitemcheckbox',
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ filters: { area: ['legal'], read: 'unread' } }),
      { filter: 'area', type: 'filter', value: ['legal'] },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await closeMenus()
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(rowTexts()).toEqual(before)
  },
}

export const ClearFilters: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    ...pagedArgs,
    defaultState: {
      filters: { area: ['legal'], read: 'unread' },
      page: 2,
    },
    onAction,
    onStateChange,
  },
  play: async ({ canvasElement }) => {
    clearReports()
    const menu = await openDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', { name: labels.viewSettings.clearFilters }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ filters: {}, page: 1 }),
      { type: 'clearFilters' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await closeMenus()
    await expect(onStateChange).toHaveBeenCalledTimes(1)
  },
}

export const ViewSwitch: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    ...pagedArgs,
    defaultState: { filters: { read: 'read' }, page: 2, view: 'late' },
    onAction,
    onStateChange,
  },
  render: (args) => (
    <Collection {...args} definition={scopedView} parts={scopedParts} />
  ),
  play: async ({ canvasElement }) => {
    clearReports()
    const views = await openViews(canvasElement, entriesView.labels.views.late)
    await userEvent.click(
      views.getByRole('button', {
        name: startsWith(entriesView.labels.views.unread),
      }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        filters: {},
        page: 1,
        savedViewId: null,
        view: 'unread',
      }),
      { type: 'view', view: 'unread' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(onStateChange).toHaveBeenCalledTimes(1)
  },
}

export const SelectionAction: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange },
  play: async ({ canvasElement }) => {
    clearReports()
    await userEvent.click(selectBoxOf(canvasElement, 'e1'))
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: ['e1'] }),
      { selectedIds: ['e1'], type: 'select' },
    )
    await expect(onAction).not.toHaveBeenCalled()

    onStateChange.mockClear()
    await userEvent.click(selectBoxOf(canvasElement, 'e3'))
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: ['e1', 'e3'] }),
      { selectedIds: ['e1', 'e3'], type: 'select' },
    )

    const bar = within(
      await within(canvasElement).findByRole('toolbar', {
        name: labels.collection.selectionActions,
      }),
    )
    await expect(
      bar.getByText(
        fill(labels.collectionCount.selectedCount.other, { count: 2 }),
      ),
    ).toBeVisible()
    await expect(
      bar.getByRole('button', { name: entriesView.labels.actions.open }),
    ).toBeDisabled()

    clearReports()
    await userEvent.click(
      bar.getByRole('button', { name: entriesView.labels.actions.markRead }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: [] }),
      { cause: 'action', selectedIds: [], type: 'select' },
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      action: 'markRead',
      ids: ['e1'],
      type: 'run',
    })
    await expect(onStateChange.mock.invocationCallOrder[0]).toBeLessThan(
      onAction.mock.invocationCallOrder[0] as number,
    )
    await waitFor(() =>
      expect(
        within(canvasElement).queryByRole('toolbar', {
          name: labels.collection.selectionActions,
        }),
      ).toBeNull(),
    )
    await expect(selectBoxOf(canvasElement, 'e1')).not.toBeChecked()
  },
}

export const PageChange: Story = {
  tags: ['!dev', '!autodocs'],
  args: { ...pagedArgs, onAction, onStateChange },
  play: async ({ canvasElement }) => {
    clearReports()
    const footer = canvasElement.querySelector<HTMLElement>(
      '[data-slot="collection-pagination"]',
    )
    if (!footer)
      throw new globalThis.Error('The collection has no pagination footer.')
    const range = within(footer)
    const pagination = within(
      range.getByRole('navigation', { name: labels.collection.pagination }),
    )
    await expect(
      range.getByText(
        fill(labels.collection.pageRange, { first: 1, last: 8, total: 24 }),
      ),
    ).toBeVisible()
    await userEvent.click(
      pagination.getByRole('button', { name: labels.collection.nextPage }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await expect(
      await range.findByText(
        fill(labels.collection.pageRange, { first: 9, last: 16, total: 24 }),
      ),
    ).toBeVisible()
  },
}

export const OpenRecord: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange },
  play: async ({ canvasElement }) => {
    clearReports()
    const canvas = within(canvasElement)
    await expect(
      canvas.queryByRole('button', {
        name: fill(labels.collection.openRecord, { label: titleOf('e4') }),
      }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', {
        name: fill(labels.collection.openRecord, { label: titleOf('e1') }),
      }),
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({ id: 'e1', type: 'open' })
    await expect(onStateChange).not.toHaveBeenCalled()
  },
}

const rowMenuOf = (container: HTMLElement, id: string) =>
  within(container).queryByRole('button', {
    name: fill(labels.collection.recordActions, { label: titleOf(id) }),
  })

const runFromRowMenu = async (container: HTMLElement) => {
  clearReports()
  await expect(rowMenuOf(container, 'e3')).toBeNull()
  const trigger = rowMenuOf(container, 'e1')
  if (!trigger) throw new globalThis.Error('Entry e1 has no row menu.')
  await userEvent.click(trigger)
  await userEvent.click(
    await screen.findByRole('menuitem', {
      name: entriesView.labels.actions.markRead,
    }),
  )
  await expect(onAction).toHaveBeenCalledTimes(1)
  await expect(onAction).toHaveBeenCalledWith({
    action: 'markRead',
    ids: ['e1'],
    type: 'run',
  })
  await expect(onStateChange).not.toHaveBeenCalled()
}

export const RowMenu: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange },
  play: async ({ canvasElement }) => {
    await runFromRowMenu(canvasElement)
  },
}

export const GalleryRowMenu: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Collection
      {...layoutsProps}
      defaultState={{ layout: 'gallery' }}
      definition={layoutsView}
      onAction={onAction}
      onStateChange={onStateChange}
      parts={layoutsParts}
    />
  ),
  play: async ({ canvasElement }) => {
    await runFromRowMenu(canvasElement)
  },
}

const plainCreateView = defineCollection({
  ...entriesView,
  create: {},
  texts: { title: 'Entradas' },
})

const createMenuView = defineCollection({
  ...entriesView,
  create: { options: ['note', 'task'] },
  labels: {
    ...entriesView.labels,
    create: { note: 'Nova nota', task: 'Nova tarefa' },
  },
  texts: { title: 'Anotações' },
})

const createParts = {
  cells: entryCells,
  icons: entriesParts.icons,
}

const plainCreateParts = defineCollectionParts(plainCreateView, createParts)

const createMenuParts = defineCollectionParts(createMenuView, createParts)

export const Create: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange },
  render: (args) => (
    <>
      <Collection
        {...args}
        definition={plainCreateView}
        parts={plainCreateParts}
      />
      <Collection
        {...args}
        definition={createMenuView}
        parts={createMenuParts}
      />
    </>
  ),
  play: async ({ canvasElement }) => {
    clearReports()
    const [plain, menu] = within(canvasElement).getAllByRole('button', {
      name: labels.collection.create,
    })
    await userEvent.click(plain)
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenLastCalledWith({ type: 'create' })

    await userEvent.click(menu)
    await userEvent.click(
      await screen.findByRole('menuitem', {
        name: createMenuView.labels.create.task,
      }),
    )
    await expect(onAction).toHaveBeenCalledTimes(2)
    await expect(onAction).toHaveBeenLastCalledWith({
      option: 'task',
      type: 'create',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
  },
}

const sortedView = defineCollection({
  ...entriesView,
  defaults: { sort: { direction: 'desc', id: 'due' } },
  labels: {
    ...entriesView.labels,
    sorts: { due: 'Prazo', owner: 'Responsável' },
  },
  sorts: ['due', 'owner'],
})

const sortedParts = defineCollectionParts(sortedView, {
  cells: entryCells,
  icons: entriesParts.icons,
})

export const GivenOrder: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange },
  render: (args) => (
    <Collection {...args} definition={sortedView} parts={sortedParts} />
  ),
  play: async ({ canvasElement }) => {
    clearReports()
    const expectGivenOrder = async () => {
      const rows = rowsOf(canvasElement)
      await expect(rows).toHaveLength(entries.length)
      for (const [index, entry] of entries.entries()) {
        await expect(rows[index]).toHaveTextContent(entry.title)
      }
    }
    await expectGivenOrder()
    await chooseInDisplay(
      canvasElement,
      labels.viewSettings.sortBy,
      sortedView.labels.sorts.owner,
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'owner' } }),
      { sort: { direction: 'asc', id: 'owner' }, type: 'sort' },
    )
    await closeMenus()
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expectGivenOrder()
  },
}

const labelledParts = defineCollectionParts(entriesView, {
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
  tags: ['!dev', '!autodocs'],
  args: { parts: labelledParts },
  play: async ({ canvasElement }) => {
    const rows = rowsOf(canvasElement)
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
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange },
  render: (args) => (
    <>
      <section aria-label="With handler">
        <Collection {...args} definition={titledView('Com tratador')} error />
      </section>
      <section aria-label="Without handler">
        <Collection
          {...args}
          definition={titledView('Sem tratador')}
          error
          onAction={undefined}
        />
      </section>
    </>
  ),
  play: async ({ canvasElement }) => {
    clearReports()
    const canvas = within(canvasElement)
    const handled = within(canvas.getByRole('region', { name: 'With handler' }))
    const bare = within(canvas.getByRole('region', { name: 'Without handler' }))
    await expect(handled.queryByRole('table')).toBeNull()
    await expect(
      handled.getByRole('toolbar', { name: labels.collection.toolbar }),
    ).toBeVisible()
    await expect(handled.getByRole('alert')).toBeVisible()
    await expect(handled.getByText(labels.viewStatus.errorTitle)).toBeVisible()
    await expect(
      handled.getByText(labels.viewStatus.errorDescription),
    ).toBeVisible()
    await userEvent.click(
      handled.getByRole('button', { name: labels.viewStatus.retry }),
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({ type: 'retry' })
    await expect(onStateChange).not.toHaveBeenCalled()

    const bareRetry = bare.getByRole('button', {
      name: labels.viewStatus.retry,
    })
    await expect(bareRetry).toBeVisible()
    await expect(userEvent.click(bareRetry)).resolves.toBeUndefined()
    await expect(onAction).toHaveBeenCalledTimes(1)
  },
}

export const StatesRender: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => (
    <>
      <section aria-label="Loading">
        <Collection
          {...args}
          definition={titledView('Carregando')}
          pending
          records={[]}
        />
      </section>
      <section aria-label="Empty">
        <Collection {...args} definition={titledView('Vazia')} records={[]} />
      </section>
      <section aria-label="Filtered">
        <Collection
          {...args}
          definition={titledView('Filtrada')}
          filtered
          records={[]}
        />
      </section>
      <section aria-label="Failed">
        <Collection {...args} definition={titledView('Falhou')} error />
      </section>
      <section aria-label="English">
        <Collection
          {...args}
          definition={titledView('Inbox')}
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
    const loadingRows = loading.getAllByText(labels.viewStatus.loadingRow)
    await expect(loadingRows.length).toBeGreaterThan(0)
    for (const row of loadingRows) {
      await expect(row.closest('[aria-busy="true"]')).not.toBeNull()
    }
    await expect(
      await within(canvas.getByRole('region', { name: 'Empty' })).findByText(
        labels.viewStatus.empty,
      ),
    ).toBeVisible()
    await expect(
      await within(canvas.getByRole('region', { name: 'Filtered' })).findByText(
        labels.viewStatus.emptyFiltered,
      ),
    ).toBeVisible()
    await expect(
      within(canvas.getByRole('region', { name: 'Failed' })).getByRole('alert'),
    ).toBeVisible()
    await expect(
      await within(canvas.getByRole('region', { name: 'English' })).findByText(
        englishLabels.viewStatus.empty,
      ),
    ).toBeVisible()
  },
}

const savedViewArgs = {
  defaultState: { savedViewId: 'legal-open' },
  onAction,
  onStateChange,
  savedViewModified: true,
  savedViews: savedEntryViews,
}

export const SavedViewTrip: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange },
  render: (args) => <SavedViewsHarness {...args} />,
  play: async ({ canvasElement }) => {
    clearReports()
    let views = await openViews(canvasElement, entriesView.labels.views.all)
    await userEvent.click(
      views.getByRole('button', { name: labels.viewSwitcher.create }),
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      operation: 'create',
      savedViewId: null,
      type: 'savedView',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(onAction).toHaveBeenCalledTimes(1)

    clearReports()
    views = await openViews(canvasElement, entriesView.labels.views.all)
    await userEvent.click(
      views.getByRole('button', { name: startsWith(createdView.label) }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, savedViewId: createdView.id }),
      { savedViewId: createdView.id, type: 'savedView' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(onStateChange).toHaveBeenCalledTimes(1)

    clearReports()
    views = await openViews(canvasElement, createdView.label)
    let menu = await openViewOptions(views, createdView.label)
    await userEvent.click(
      menu.getByRole('menuitem', { name: labels.viewSwitcher.rename }),
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      operation: 'rename',
      savedViewId: createdView.id,
      type: 'savedView',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(onAction).toHaveBeenCalledTimes(1)

    clearReports()
    views = await openViews(canvasElement, renamedLabel)
    menu = await openViewOptions(views, renamedLabel)
    await userEvent.click(
      menu.getByRole('menuitem', { name: labels.viewSwitcher.delete }),
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      operation: 'delete',
      savedViewId: createdView.id,
      type: 'savedView',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(onAction).toHaveBeenCalledTimes(1)
  },
}

export const SavedViewMenu: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    ...savedViewArgs,
    defaultState: {
      savedViewId: 'legal-open',
      sort: { direction: 'asc', id: 'oldest' },
    },
  },
  play: async ({ canvasElement }) => {
    const current = savedEntryViews[0].label
    const other = savedEntryViews[1]

    clearReports()
    let views = await openViews(canvasElement, current)
    await userEvent.click(
      views.getByRole('button', { name: labels.viewSwitcher.create }),
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      operation: 'create',
      savedViewId: null,
      type: 'savedView',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(onAction).toHaveBeenCalledTimes(1)

    clearReports()
    views = await openViews(canvasElement, current)
    await userEvent.click(views.getByRole('button', { name: updatePrefix }))
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      operation: 'update',
      savedViewId: 'legal-open',
      type: 'savedView',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(onAction).toHaveBeenCalledTimes(1)

    for (const [operation, label] of [
      ['rename', labels.viewSwitcher.rename],
      ['duplicate', labels.viewSwitcher.duplicate],
      ['delete', labels.viewSwitcher.delete],
    ] as const) {
      clearReports()
      views = await openViews(canvasElement, current)
      const menu = await openViewOptions(views, other.label)
      await userEvent.click(menu.getByRole('menuitem', { name: label }))
      await expect(onAction).toHaveBeenCalledTimes(1)
      await expect(onAction).toHaveBeenCalledWith({
        operation,
        savedViewId: other.id,
        type: 'savedView',
      })
      await expect(onStateChange).not.toHaveBeenCalled()
      await expectViewsClosed()
      await expect(onAction).toHaveBeenCalledTimes(1)
    }

    clearReports()
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    const display = await openDisplay(canvasElement)
    await userEvent.click(
      display.getByRole('menuitem', {
        name: labels.viewSettings.savePreference,
      }),
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      state: expect.objectContaining({ savedViewId: 'legal-open' }),
      type: 'savePreference',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
    await closeMenus()
    await expect(onAction).toHaveBeenCalledTimes(1)

    clearReports()
    views = await openViews(canvasElement, current)
    await userEvent.click(
      views.getByRole('button', { name: startsWith(other.label) }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, savedViewId: other.id }),
      { savedViewId: other.id, type: 'savedView' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await expectViewsClosed()
    await expect(onStateChange).toHaveBeenCalledTimes(1)
  },
}

export const SavedViewsOffered: Story = {
  tags: ['!dev', '!autodocs'],
  args: savedViewArgs,
  play: async ({ canvasElement }) => {
    const views = await openViews(canvasElement, savedEntryViews[0].label)
    const group = within(
      views.getByRole('group', { name: labels.viewSwitcher.savedViews }),
    )
    for (const savedView of savedEntryViews) {
      await expect(
        group.getByRole('button', { name: startsWith(savedView.label) }),
      ).toBeVisible()
    }
    const menu = await openViewOptions(views, savedEntryViews[1].label)
    await expect(
      menu.getAllByRole('menuitem').map((item) => item.textContent),
    ).toEqual([
      labels.viewSwitcher.rename,
      labels.viewSwitcher.duplicate,
      labels.viewSwitcher.delete,
    ])
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(
      views.getByRole('button', { name: updatePrefix }),
    ).toBeVisible()
    await expect(
      views.getByRole('button', { name: labels.viewSwitcher.create }),
    ).toBeVisible()
    await closeViews()
  },
}

export const NoSavedViews: Story = {
  tags: ['!dev', '!autodocs'],
  args: { savedViews: savedEntryViews },
  render: (args) => (
    <Collection {...args} definition={scopedView} parts={scopedParts} />
  ),
  play: async ({ canvasElement }) => {
    const views = await openViews(canvasElement, entriesView.labels.views.all)
    await expect(
      views.getByRole('button', {
        name: startsWith(entriesView.labels.views.late),
      }),
    ).toBeVisible()
    await expect(
      views.queryByRole('group', { name: labels.viewSwitcher.savedViews }),
    ).toBeNull()
    await expect(
      views.queryByRole('button', { name: labels.viewSwitcher.create }),
    ).toBeNull()
    await expect(
      views.queryByRole('button', {
        name: startsWith(savedEntryViews[0].label),
      }),
    ).toBeNull()
    await expect(
      views.queryAllByRole('button', { name: optionsPrefix }),
    ).toHaveLength(0)
    await closeViews()
  },
}

export const Grouping: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange, records: groupedEntries },
  play: async ({ canvasElement }) => {
    clearReports()
    const canvas = within(canvasElement)
    const legal = areaLabelOf('legal')
    const collapseLegal = {
      name: startsWith(fill(labels.collection.collapseGroup, { group: legal })),
    }
    await expect(canvas.queryByRole('button', collapseLegal)).toBeNull()

    await chooseInDisplay(
      canvasElement,
      labels.viewSettings.groupBy,
      entriesView.labels.groupings.area,
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        collapsedGroupIds: [],
        groupBy: 'area',
        page: 1,
      }),
      { groupBy: 'area', type: 'groupBy' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await closeMenus()
    await expect(onStateChange).toHaveBeenCalledTimes(1)

    clearReports()
    await userEvent.click(await canvas.findByRole('button', collapseLegal))
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ collapsedGroupIds: ['legal'] }),
      { collapsed: true, groupId: 'legal', type: 'collapseGroup' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() => expect(canvas.queryByText(titleOf('e1'))).toBeNull())
    await expect(
      canvas.getByRole('button', {
        name: startsWith(fill(labels.collection.expandGroup, { group: legal })),
      }),
    ).toBeVisible()
  },
}

const footerOf = (container: HTMLElement) => {
  const footer = container.querySelector<HTMLElement>(
    '[data-slot="collection-pagination"]',
  )
  if (!footer)
    throw new globalThis.Error('The collection has no pagination footer.')
  return within(footer)
}

const selectionBarOf = (container: HTMLElement) =>
  within(container).queryByRole('toolbar', {
    name: labels.collection.selectionActions,
  })

const expectRange = (
  container: HTMLElement,
  range: { first: number; last: number },
) =>
  expect(
    footerOf(container).getByText(
      fill(labels.collection.pageRange, { ...range, total: 24 }),
    ),
  ).toBeVisible()

const nextPageOf = (container: HTMLElement) =>
  within(
    footerOf(container).getByRole('navigation', {
      name: labels.collection.pagination,
    }),
  ).getByRole('button', { name: labels.collection.nextPage })

type EntriesState = NonNullable<EntriesViewProps['state']>

function ControlledHarness(props: EntriesViewProps) {
  const [state, setState] = useState<EntriesState>({
    ...initialCollectionState(entriesView),
    page: 2,
    selectedIds: ['e3'],
  })
  return (
    <Collection
      {...props}
      onStateChange={(next, change) => {
        props.onStateChange?.(next, change)
        setState(next)
      }}
      state={state}
    />
  )
}

export const Controlled: Story = {
  tags: ['!dev', '!autodocs'],
  args: { ...pagedArgs, onAction, onStateChange },
  render: (args) => <ControlledHarness {...args} />,
  play: async ({ canvasElement }) => {
    clearReports()
    await expect(selectBoxOf(canvasElement, 'e3')).toBeChecked()
    await expect(selectBoxOf(canvasElement, 'e1')).not.toBeChecked()
    await expectRange(canvasElement, { first: 9, last: 16 })
    await expect(
      within(canvasElement).getByText(
        fill(labels.collectionCount.selectedCount.one, { count: 1 }),
      ),
    ).toBeVisible()

    await userEvent.click(selectBoxOf(canvasElement, 'e1'))
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 2,
        selectedIds: expect.arrayContaining(['e1', 'e3']),
      }),
      { selectedIds: expect.arrayContaining(['e1', 'e3']), type: 'select' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() => expect(selectBoxOf(canvasElement, 'e1')).toBeChecked())
    await expect(selectBoxOf(canvasElement, 'e3')).toBeChecked()
    await expect(
      within(canvasElement).getByText(
        fill(labels.collectionCount.selectedCount.other, { count: 2 }),
      ),
    ).toBeVisible()
    await expect(onStateChange).toHaveBeenCalledTimes(1)

    clearReports()
    await userEvent.click(nextPageOf(canvasElement))
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 3, selectedIds: [] }),
      { page: 3, type: 'page' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() => expectRange(canvasElement, { first: 17, last: 24 }))
    await waitFor(() => expect(selectionBarOf(canvasElement)).toBeNull())
    await expect(selectBoxOf(canvasElement, 'e1')).not.toBeChecked()
    await expect(selectBoxOf(canvasElement, 'e3')).not.toBeChecked()
    await expect(onStateChange).toHaveBeenCalledTimes(1)

    clearReports()
    await chooseInDisplay(
      canvasElement,
      labels.viewSettings.sortBy,
      entriesView.labels.sorts.oldest,
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        sort: { direction: 'asc', id: 'oldest' },
      }),
      { sort: { direction: 'asc', id: 'oldest' }, type: 'sort' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await closeMenus()
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await waitFor(() => expectRange(canvasElement, { first: 1, last: 8 }))

    const sortMenu = await openDisplay(canvasElement)
    await userEvent.click(
      sortMenu.getByRole('menuitem', {
        name: startsWith(labels.viewSettings.sortBy),
      }),
    )
    await expect(
      await screen.findByRole('menuitemradio', {
        name: startsWith(entriesView.labels.sorts.oldest),
      }),
    ).toBeChecked()
    await closeMenus()
    await expect(onStateChange).toHaveBeenCalledTimes(1)
  },
}

export const Rejected: Story = {
  tags: ['!dev', '!autodocs'],
  args: { ...pagedArgs, onAction, onStateChange },
  render: (args) => (
    <Collection {...args} state={initialCollectionState(entriesView)} />
  ),
  play: async ({ canvasElement }) => {
    clearReports()
    const select = { selectedIds: ['e1'], type: 'select' }
    await userEvent.click(selectBoxOf(canvasElement, 'e1'))
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ selectedIds: ['e1'] }),
      select,
    )
    await expect(selectBoxOf(canvasElement, 'e1')).not.toBeChecked()
    await expect(selectionBarOf(canvasElement)).toBeNull()

    await userEvent.click(selectBoxOf(canvasElement, 'e1'))
    await expect(onStateChange).toHaveBeenCalledTimes(2)
    await expect(onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ selectedIds: ['e1'] }),
      select,
    )
    await expect(selectBoxOf(canvasElement, 'e1')).not.toBeChecked()
    await expect(onAction).not.toHaveBeenCalled()

    clearReports()
    await userEvent.click(nextPageOf(canvasElement))
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
    await expectRange(canvasElement, { first: 1, last: 8 })

    await userEvent.click(nextPageOf(canvasElement))
    await expect(onStateChange).toHaveBeenCalledTimes(2)
    await expect(onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
    await expectRange(canvasElement, { first: 1, last: 8 })
    await expect(onAction).not.toHaveBeenCalled()
  },
}

export const PageSelection: Story = {
  tags: ['!dev', '!autodocs'],
  args: { ...pagedArgs, onAction, onStateChange },
  play: async ({ canvasElement }) => {
    clearReports()
    await userEvent.click(selectBoxOf(canvasElement, 'e1'))
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(
      await within(canvasElement).findByRole('toolbar', {
        name: labels.collection.selectionActions,
      }),
    ).toBeVisible()

    clearReports()
    await userEvent.click(nextPageOf(canvasElement))
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 2, selectedIds: [] }),
      { page: 2, type: 'page' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() => expect(selectionBarOf(canvasElement)).toBeNull())
    await expect(selectBoxOf(canvasElement, 'e1')).not.toBeChecked()

    clearReports()
    await userEvent.click(selectBoxOf(canvasElement, 'e5'))
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: ['e5'] }),
      { selectedIds: ['e5'], type: 'select' },
    )
    const bar = within(
      await within(canvasElement).findByRole('toolbar', {
        name: labels.collection.selectionActions,
      }),
    )
    await expect(
      bar.getByText(
        fill(labels.collectionCount.selectedCount.one, { count: 1 }),
      ),
    ).toBeVisible()

    clearReports()
    await userEvent.click(
      bar.getByRole('button', { name: entriesView.labels.actions.markRead }),
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      action: 'markRead',
      ids: ['e5'],
      type: 'run',
    })
    await expect(onStateChange).toHaveBeenCalledTimes(1)
  },
}

export const ErrorPending: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange },
  render: (args) => (
    <>
      <section aria-label="Without records">
        <Collection
          {...args}
          definition={titledView('Sem registros')}
          error
          pending
          records={[]}
        />
      </section>
      <section aria-label="With records">
        <Collection
          {...args}
          definition={titledView('Com registros')}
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
        section.getByText(labels.viewStatus.errorTitle),
      ).toBeVisible()
      await expect(section.queryByRole('table')).toBeNull()
      await expect(
        section.queryAllByText(labels.viewStatus.loadingRow),
      ).toHaveLength(0)
      await expect(
        section.getByRole('toolbar', { name: labels.collection.toolbar }),
      ).toBeVisible()
    }
  },
}

const openRecordPrefix = startsWith(
  labels.collection.openRecord.split('{label}')[0],
)

export const NoHandler: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange },
  render: (args) => (
    <>
      <section aria-label="With handler">
        <Collection {...args} definition={titledView('Com tratador')} />
      </section>
      <section aria-label="Without handler">
        <Collection
          {...args}
          definition={titledView('Sem tratador')}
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
      handled.getAllByRole('button', { name: openRecordPrefix }).length,
    ).toBeGreaterThan(0)
    await expect(bare.getAllByRole('row').length).toBeGreaterThan(
      entries.length,
    )
    await expect(
      bare.queryAllByRole('button', { name: openRecordPrefix }),
    ).toHaveLength(0)
  },
}

type DrawnLayout = 'calendar' | 'datatable' | 'gallery' | 'kanban' | 'list'

const chooseLayout = async (container: HTMLElement, layout: DrawnLayout) => {
  const menu = await openDisplay(container)
  await userEvent.click(
    menu.getByRole('menuitemradio', { name: labels.viewLayout[layout] }),
  )
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const listRowsOf = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>('[data-slot="list-row"]'))

const galleryCardsOf = (container: HTMLElement) =>
  Array.from(
    container.querySelectorAll<HTMLElement>(
      '[data-slot="gallery-view"] article',
    ),
  )

const recordOf = (records: readonly HTMLElement[], id: string) => {
  const found = records.find((record) =>
    record.textContent?.includes(titleOf(id)),
  )
  if (!found) throw new globalThis.Error(`No record shows entry ${id}.`)
  return found
}

const keptState = {
  filters: { read: 'unread' },
  page: 2,
  selectedIds: ['e1'],
  sort: { direction: 'asc', id: 'oldest' },
} as const

const expectOneLayoutChange = async (layout: DrawnLayout) => {
  await expect(onStateChange).toHaveBeenCalledTimes(1)
  await expect(onStateChange).toHaveBeenCalledWith(
    expect.objectContaining({ ...keptState, layout }),
    { layout, type: 'layout' },
  )
  await expect(onAction).not.toHaveBeenCalled()
}

export const LayoutSwitch: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Collection
      {...layoutsProps}
      {...pagedArgs}
      defaultState={keptState}
      definition={layoutsView}
      onAction={onAction}
      onStateChange={onStateChange}
      parts={layoutsParts}
    />
  ),
  play: async ({ canvasElement }) => {
    clearReports()
    const selected = fill(labels.collectionCount.selectedCount.one, {
      count: 1,
    })
    await expect(rowsOf(canvasElement)).toHaveLength(entries.length)
    await expect(selectBoxOf(canvasElement, 'e1')).toBeChecked()

    await chooseLayout(canvasElement, 'list')
    await expectOneLayoutChange('list')
    await waitFor(() =>
      expect(listRowsOf(canvasElement)).toHaveLength(entries.length),
    )
    await expect(within(canvasElement).queryByRole('table')).toBeNull()
    const firstRow = recordOf(listRowsOf(canvasElement), 'e1')
    await expect(firstRow).toHaveAttribute('data-state', 'selected')
    await expect(recordOf(listRowsOf(canvasElement), 'e2')).not.toHaveAttribute(
      'data-state',
    )
    await expect(within(firstRow).getByText('Marina Costa')).toBeVisible()
    await expect(
      within(selectionBarOf(canvasElement) as HTMLElement).getByText(selected),
    ).toBeVisible()
    await expect(
      within(recordOf(listRowsOf(canvasElement), 'e4')).queryByRole('button'),
    ).toBeNull()

    clearReports()
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: titleOf('e2') }),
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({ id: 'e2', type: 'open' })
    await expect(onStateChange).not.toHaveBeenCalled()

    clearReports()
    await chooseLayout(canvasElement, 'gallery')
    await expectOneLayoutChange('gallery')
    await waitFor(() =>
      expect(galleryCardsOf(canvasElement)).toHaveLength(entries.length),
    )
    await expect(listRowsOf(canvasElement)).toHaveLength(0)
    await expect(recordOf(galleryCardsOf(canvasElement), 'e1')).toHaveAttribute(
      'data-state',
      'selected',
    )
    await expect(
      within(selectionBarOf(canvasElement) as HTMLElement).getByText(selected),
    ).toBeVisible()

    clearReports()
    const menu = await openDisplay(canvasElement)
    await expect(
      menu.getByRole('menuitemradio', { name: labels.viewLayout.gallery }),
    ).toBeChecked()
    await expect(
      menu.queryByRole('menuitem', {
        name: startsWith(labels.viewSettings.groupBy),
      }),
    ).toBeNull()
    await expect(
      menu.getByRole('menuitem', {
        name: startsWith(labels.viewSettings.sortBy),
      }),
    ).toBeVisible()
    await userEvent.click(
      menu.getByRole('menuitemradio', { name: labels.viewLayout.datatable }),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expectOneLayoutChange('datatable')
    await waitFor(() =>
      expect(rowsOf(canvasElement)).toHaveLength(entries.length),
    )
    await expect(selectBoxOf(canvasElement, 'e1')).toBeChecked()
    await expect(galleryCardsOf(canvasElement)).toHaveLength(0)
    await expect(onStateChange).toHaveBeenCalledTimes(1)
  },
}

const titledLayoutsView = (title: string) =>
  defineCollection({
    ...layoutsView,
    texts: { ...layoutsView.texts, title },
  })

export const LayoutStatesRender: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <>
      <section aria-label="List loading">
        <Collection
          catalogs={entryCatalogs}
          defaultState={{ layout: 'list' }}
          definition={titledLayoutsView('Lista carregando')}
          parts={layoutsParts}
          pending
          records={[]}
        />
      </section>
      <section aria-label="Gallery empty">
        <Collection
          catalogs={entryCatalogs}
          defaultState={{ layout: 'gallery' }}
          definition={titledLayoutsView('Galeria vazia')}
          parts={layoutsParts}
          records={[]}
        />
      </section>
      <section aria-label="List filtered">
        <Collection
          catalogs={entryCatalogs}
          defaultState={{ layout: 'list' }}
          definition={titledLayoutsView('Lista filtrada')}
          filtered
          parts={layoutsParts}
          records={[]}
        />
      </section>
      <section aria-label="Gallery failed">
        <Collection
          catalogs={entryCatalogs}
          defaultState={{ layout: 'gallery' }}
          definition={titledLayoutsView('Galeria com erro')}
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
          name: labels.viewStatus.loadingRow,
        })
      ).length,
    ).toBeGreaterThan(0)
    await expect(
      listRowsOf(loading).filter((row) => !row.closest('output')),
    ).toHaveLength(0)

    const empty = sectionOf('Gallery empty')
    await expect(
      await within(empty).findByText(labels.viewStatus.empty),
    ).toBeVisible()
    await expect(galleryCardsOf(empty)).toHaveLength(0)

    const filtered = sectionOf('List filtered')
    await expect(
      await within(filtered).findByText(labels.viewStatus.emptyFiltered),
    ).toBeVisible()

    const failed = sectionOf('Gallery failed')
    await expect(within(failed).getByRole('alert')).toBeVisible()
    await expect(galleryCardsOf(failed)).toHaveLength(0)
  },
}

const regionOf = (container: HTMLElement, name: string) =>
  within(within(container).getByRole('region', { name }))

const dragHandleName = (id: string) => `Mover card ${titleOf(id)}`

const dragOverlay = () => document.querySelector('[data-dnd-overlay]')

export const KanbanMove: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <MovingBoard
      defaultState={{ layout: 'list' }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ canvasElement }) => {
    clearReports()
    const legal = areaLabelOf('legal')
    const finance = areaLabelOf('finance')

    await chooseLayout(canvasElement, 'kanban')
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ groupBy: 'area', layout: 'kanban' }),
      { layout: 'kanban', type: 'layout' },
    )
    const legalColumn = await waitFor(() => regionOf(canvasElement, legal))
    await expect(legalColumn.getByText(titleOf('e4'))).toBeVisible()
    await expect(
      legalColumn.queryByRole('button', { name: dragHandleName('e4') }),
    ).toBeNull()

    clearReports()
    legalColumn.getByRole('button', { name: dragHandleName('e1') }).focus()
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).not.toBeEmptyDOMElement())
    await userEvent.keyboard('[ArrowRight]')
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).toBeEmptyDOMElement())

    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      groupBy: 'area',
      id: 'e1',
      to: 'finance',
      type: 'move',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(
        regionOf(canvasElement, finance).getByText(titleOf('e1')),
      ).toBeVisible(),
    )
  },
}

export const ListRowSelection: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Collection
      catalogs={entryCatalogs}
      defaultState={{ layout: 'list' }}
      definition={boardView}
      onAction={onAction}
      onStateChange={onStateChange}
      parts={boardParts}
      records={entries}
    />
  ),
  play: async ({ canvasElement }) => {
    clearReports()
    await userEvent.click(selectBoxOf(canvasElement, 'e2'))
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: ['e2'] }),
      { selectedIds: ['e2'], type: 'select' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(recordOf(listRowsOf(canvasElement), 'e2')).toHaveAttribute(
        'data-state',
        'selected',
      ),
    )
    await expect(selectBoxOf(canvasElement, 'e2')).toBeChecked()

    clearReports()
    await userEvent.click(selectBoxOf(canvasElement, 'e2'))
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: [] }),
      { selectedIds: [], type: 'select' },
    )
    await waitFor(() =>
      expect(selectBoxOf(canvasElement, 'e2')).not.toBeChecked(),
    )

    clearReports()
    const allIds = entries.map((entry) => entry.id)
    const selectAll = within(canvasElement).getByRole('checkbox', {
      name: labels.collection.selectAll,
    })
    await userEvent.click(selectAll)
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: allIds }),
      { selectedIds: allIds, type: 'select' },
    )
    await waitFor(() => expect(selectBoxOf(canvasElement, 'e8')).toBeChecked())
    await expect(selectAll).toBeChecked()

    clearReports()
    await userEvent.click(selectAll)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ selectedIds: [] }),
      { selectedIds: [], type: 'select' },
    )
    await waitFor(() =>
      expect(selectBoxOf(canvasElement, 'e8')).not.toBeChecked(),
    )
  },
}

const listGroupLabels = (container: HTMLElement) =>
  Array.from(
    container.querySelectorAll<HTMLElement>('[data-slot="list-group"]'),
  ).map(
    (group) =>
      document.getElementById(group.getAttribute('aria-labelledby') ?? '')
        ?.textContent,
  )

export const GroupedListCollapse: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Collection
      catalogs={entryCatalogs}
      defaultState={{ groupBy: 'area', layout: 'list' }}
      definition={boardView}
      onAction={onAction}
      onStateChange={onStateChange}
      parts={boardParts}
      records={entries}
    />
  ),
  play: async ({ canvasElement }) => {
    clearReports()
    const legal = areaLabelOf('legal')
    await waitFor(() =>
      expect(listGroupLabels(canvasElement)).toEqual(
        entryCatalogs.areas.map((area) => area.label),
      ),
    )
    const legalGroup = regionOf(canvasElement, legal)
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

    const menu = await openDisplay(canvasElement)
    await expect(
      menu.getByRole('menuitem', {
        name: startsWith(labels.viewSettings.groupBy),
      }),
    ).toBeVisible()
    await closeMenus()

    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: fill(labels.collection.collapseGroup, { group: legal }),
      }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ collapsedGroupIds: ['legal'] }),
      { collapsed: true, groupId: 'legal', type: 'collapseGroup' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(within(canvasElement).queryByText(titleOf('e1'))).toBeNull(),
    )
    await expect(
      within(canvasElement).getByRole('button', {
        name: fill(labels.collection.expandGroup, { group: legal }),
      }),
    ).toBeVisible()
  },
}

const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)))

const centerOf = (element: Element) => {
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
  const start = centerOf(from)
  const end = centerOf(to)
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

const monthCellOf = (container: HTMLElement, day: number) => {
  const key = `2026-12-${String(day).padStart(2, '0')}`
  const cell = container.querySelector<HTMLElement>(
    `[data-slot="calendar-month-grid"] [data-calendar-date="${key}"]`,
  )
  if (!cell) throw new globalThis.Error(`The month shows no day ${key}.`)
  return cell
}

export const CalendarReschedule: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ReschedulingCalendar
      defaultState={{ layout: 'datatable' }}
      onAction={onAction}
      onStateChange={onStateChange}
    />
  ),
  play: async ({ canvasElement }) => {
    clearReports()
    await chooseLayout(canvasElement, 'calendar')
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ layout: 'calendar' }),
      { layout: 'calendar', type: 'layout' },
    )
    const chip = await waitFor(() =>
      within(monthCellOf(canvasElement, 12)).getByText(titleOf('e1')),
    )

    clearReports()
    await dragWithPointer(chip, monthCellOf(canvasElement, 16))

    await waitFor(() => expect(onAction).toHaveBeenCalledTimes(1))
    await expect(onAction).toHaveBeenCalledWith({
      event: 'reschedule',
      payload: expect.objectContaining({
        isAllDay: true,
        recordKey: 'e1',
        sourceStart: dayStart(decemberDay(12)),
        start: dayStart(decemberDay(16)),
      }),
      type: 'event',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(
        within(monthCellOf(canvasElement, 16)).getByText(titleOf('e1')),
      ).toBeVisible(),
    )
  },
}

const pendingCreateParts = defineCollectionParts(plainCreateView, {
  ...createParts,
  slots: {
    toolbarEnd: ({ pending }) => (
      <button disabled={pending} type="button">
        Exportar
      </button>
    ),
  },
})

export const CreatePending: Story = {
  tags: ['!dev', '!autodocs'],
  args: { pending: true },
  render: (args) => (
    <Collection
      {...args}
      definition={plainCreateView}
      parts={pendingCreateParts}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('button', { name: labels.collection.create }),
    ).toHaveAttribute('aria-disabled', 'true')
    await expect(
      canvas.getByRole('button', { name: 'Exportar' }),
    ).toBeDisabled()
  },
}

export const CatalogLoading: Story = {
  tags: ['!dev', '!autodocs'],
  args: { catalogs: {}, catalogsLoading: { areas: true } },
  play: async ({ canvasElement }) => {
    const menu = await openDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', {
        name: startsWith(entriesView.labels.filters.area),
      }),
    )
    await waitFor(() =>
      expect(
        document.querySelectorAll(
          '[role="menu"][aria-busy="true"] [data-slot="skeleton"]',
        ),
      ).toHaveLength(3),
    )
    await closeMenus()
  },
}

const blockedReason = 'Sem permissão'

export const ActionDisabledReason: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    actionState: ({ action }) =>
      action === 'markRead'
        ? { disabled: true, reason: blockedReason }
        : undefined,
    onAction,
    onStateChange,
  },
  play: async ({ canvasElement }) => {
    clearReports()
    const trigger = rowMenuOf(canvasElement, 'e1')
    if (!trigger) throw new globalThis.Error('Entry e1 has no row menu.')
    await userEvent.click(trigger)
    const item = await screen.findByRole('menuitem', {
      name: startsWith(entriesView.labels.actions.markRead),
    })
    await expect(item).toHaveAttribute('aria-disabled', 'true')
    await expect(within(item).getByText(blockedReason)).toBeVisible()
    await expect(onAction).not.toHaveBeenCalled()
    await closeMenus()

    await userEvent.click(selectBoxOf(canvasElement, 'e1'))
    const bar = within(
      await within(canvasElement).findByRole('toolbar', {
        name: labels.collection.selectionActions,
      }),
    )
    const button = bar.getByRole('button', {
      name: entriesView.labels.actions.markRead,
    })
    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute('title', blockedReason)
  },
}
