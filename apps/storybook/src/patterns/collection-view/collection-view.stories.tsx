import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  enVocabularyLabels,
  ptBRVocabularyLabels,
} from '@tc96/ui/lib/vocabulary'
import {
  CollectionView,
  type CollectionViewProps,
  defineCollectionParts,
  defineCollectionView,
} from '@tc96/ui/patterns'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../test-utils/meta-component'
import {
  entries,
  entriesParts,
  entriesView,
  entryCatalogs,
  entryCounts,
  groupedEntries,
  savedEntryViews,
} from './collection-view-fixtures.tsx'

type EntriesViewProps = CollectionViewProps<typeof entriesView>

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
  component: metaComponent<EntriesViewProps>(CollectionView),
  parameters: { docs: { source: { inlineLimit: 300 } }, layout: 'padded' },
  render: (args) => <CollectionView {...args} />,
  title: 'Patterns/CollectionView',
} satisfies Meta<EntriesViewProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { pageCount: 3, pageSize: 8, total: 24 },
}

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
    <CollectionView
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

const scopedView = defineCollectionView({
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
  defineCollectionView({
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
  },
}

export const Filter: Story = {
  tags: ['!dev', '!autodocs'],
  args: { ...pagedArgs, defaultState: { page: 2 }, onAction, onStateChange },
  play: async ({ canvasElement }) => {
    clearReports()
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
    <CollectionView {...args} definition={scopedView} parts={scopedParts} />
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

export const GivenOrder: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange },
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
      entriesView.labels.sorts.oldest,
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'oldest' } }),
      { sort: { direction: 'asc', id: 'oldest' }, type: 'sort' },
    )
    await closeMenus()
    await expectGivenOrder()
  },
}

export const RetryError: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction, onStateChange },
  render: (args) => (
    <>
      <section aria-label="With handler">
        <CollectionView
          {...args}
          definition={titledView('Com tratador')}
          error
        />
      </section>
      <section aria-label="Without handler">
        <CollectionView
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
        <CollectionView
          {...args}
          definition={titledView('Carregando')}
          pending
          records={[]}
        />
      </section>
      <section aria-label="Empty">
        <CollectionView
          {...args}
          definition={titledView('Vazia')}
          records={[]}
        />
      </section>
      <section aria-label="Filtered">
        <CollectionView
          {...args}
          definition={titledView('Filtrada')}
          filtered
          records={[]}
        />
      </section>
      <section aria-label="Failed">
        <CollectionView {...args} definition={titledView('Falhou')} error />
      </section>
      <section aria-label="English">
        <CollectionView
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
    <CollectionView {...args} definition={scopedView} parts={scopedParts} />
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
