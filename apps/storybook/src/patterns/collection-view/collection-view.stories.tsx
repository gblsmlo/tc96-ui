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
  if (!entry) throw new Error(`The fixture has no entry ${id}.`)
  return entry.title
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
    const pagination = within(
      within(canvasElement).getByRole('navigation', {
        name: labels.collection.pagination,
      }),
    )
    await expect(
      pagination.getByText(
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
      await pagination.findByText(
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
        <CollectionView {...args} error />
      </section>
      <section aria-label="Without handler">
        <CollectionView {...args} error onAction={undefined} />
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
        <CollectionView {...args} pending records={[]} />
      </section>
      <section aria-label="Empty">
        <CollectionView {...args} records={[]} />
      </section>
      <section aria-label="Filtered">
        <CollectionView {...args} filtered records={[]} />
      </section>
      <section aria-label="Failed">
        <CollectionView {...args} error />
      </section>
      <section aria-label="English">
        <CollectionView {...args} locale="en" records={[]} />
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
      within(canvas.getByRole('region', { name: 'Empty' })).getByText(
        labels.viewStatus.empty,
      ),
    ).toBeVisible()
    await expect(
      within(canvas.getByRole('region', { name: 'Filtered' })).getByText(
        labels.viewStatus.emptyFiltered,
      ),
    ).toBeVisible()
    await expect(
      within(canvas.getByRole('region', { name: 'Failed' })).getByRole('alert'),
    ).toBeVisible()
    await expect(
      within(canvas.getByRole('region', { name: 'English' })).getByText(
        englishLabels.viewStatus.empty,
      ),
    ).toBeVisible()
  },
}
