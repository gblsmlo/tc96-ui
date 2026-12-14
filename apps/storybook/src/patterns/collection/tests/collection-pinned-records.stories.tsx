import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  type CollectionRecordProps,
  type CollectionSlotProps,
  collectionType,
  defineCollection,
  defineCollectionParts,
} from '@tc96/patterns'
import { Card, CardHeader, CardTitle } from '@tc96/primitives/card'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  type DocumentRecord,
  initialDocuments,
  kindOptionOf,
} from '../fixtures/documents'

const documentsView = defineCollection({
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

const galleryOnlyView = defineCollection({
  columns: [{ id: 'title', size: 320 }],
  key: 'gallery-documents',
  labels: { columns: { title: 'Título' }, sorts: { title: 'Título' } },
  layouts: { gallery: true },
  record: { key: 'id', label: 'title', type: collectionType<DocumentRecord>() },
  sorts: ['title'],
  texts: { title: 'Documentos' },
})

type DocumentsView = typeof documentsView

function TitleCell({ record }: CollectionCellProps<DocumentsView>) {
  return <span className="truncate font-medium">{record.title}</span>
}

function KindCell({ record }: CollectionCellProps<DocumentsView>) {
  return <span className="truncate">{kindOptionOf(record.kind).label}</span>
}

function DocumentCard({ record }: CollectionRecordProps<DocumentsView>) {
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

function PinnedStrip({ records, state }: CollectionSlotProps<DocumentsView>) {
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

const documentsParts = defineCollectionParts(documentsView, {
  cells: { kind: KindCell, title: TitleCell },
  records: { gallery: DocumentCard },
  slots: { beforeRecords: PinnedStrip },
})

const galleryOnlyParts = defineCollectionParts(galleryOnlyView, {
  cells: {
    title: ({ record }: CollectionCellProps<typeof galleryOnlyView>) => (
      <span>{record.title}</span>
    ),
  },
  records: {
    gallery: ({ record }: CollectionRecordProps<typeof galleryOnlyView>) => (
      <Card render={<article aria-label={record.title} />} />
    ),
  },
})

type PinnedDocumentsProps = Omit<
  CollectionProps<DocumentsView>,
  'definition' | 'parts' | 'records'
>

function PinnedDocuments(props: PinnedDocumentsProps) {
  return (
    <div className="flex h-80 flex-col">
      <Collection
        {...props}
        definition={documentsView}
        parts={documentsParts}
        records={initialDocuments}
      />
    </div>
  )
}

const meta = {
  args: { onAction: fn(), onStateChange: fn() },
  component: PinnedDocuments,
  parameters: { layout: 'padded' },
  tags: ['!dev', '!autodocs'],
  title: 'Patterns/Collection/Tests/PinnedRecords',
} satisfies Meta<typeof PinnedDocuments>

export default meta

type Story = StoryObj<typeof meta>

const pinnedTitles = initialDocuments
  .filter((record) => record.pinned)
  .map((record) => record.title)

const stickyBodyOf = (canvasElement: HTMLElement) =>
  canvasElement.querySelector<HTMLElement>(
    '[data-slot="data-table-sticky-rows"]',
  )

const findStickyBody = (canvasElement: HTMLElement) =>
  waitFor(() => {
    const body = stickyBodyOf(canvasElement)
    if (!body) throw new Error('The pinned rows have no sticky body.')
    return body
  })

const selectionBarOf = async (canvasElement: HTMLElement) =>
  within(
    await within(canvasElement).findByRole('toolbar', {
      name: 'Ações dos itens selecionados',
    }),
  )

const checkboxOf = (canvasElement: HTMLElement, title: string) =>
  within(canvasElement).findByRole('checkbox', {
    name: new RegExp(title),
  })

export const StickyRecordsStayUnderTheHeader: Story = {
  play: async ({ canvasElement }) => {
    const stickyBody = await findStickyBody(canvasElement)
    await expect(
      within(stickyBody)
        .getAllByRole('row')
        .map((row) =>
          pinnedTitles.find((title) => row.textContent?.includes(title)),
        ),
    ).toEqual(pinnedTitles)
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
  play: async ({ canvasElement }) => {
    await findStickyBody(canvasElement)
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
  play: async ({ args, canvasElement }) => {
    const loose = initialDocuments.find((record) => !record.pinned)
    const pinned = initialDocuments.find((record) => record.pinned)
    if (!loose || !pinned)
      throw new Error('The story needs a pinned and an unpinned record.')
    await userEvent.click(await checkboxOf(canvasElement, loose.title))
    const bar = await selectionBarOf(canvasElement)
    await expect(bar.getByRole('button', { name: 'Desafixar' })).toBeDisabled()
    await userEvent.click(bar.getByRole('button', { name: 'Fixar' }))
    await expect(args.onAction).toHaveBeenLastCalledWith({
      action: 'pin',
      ids: [loose.id],
      type: 'run',
    })

    await userEvent.click(await checkboxOf(canvasElement, loose.title))
    await userEvent.click(await checkboxOf(canvasElement, pinned.title))
    await userEvent.click(
      (await selectionBarOf(canvasElement)).getByRole('button', {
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
  args: { defaultState: { layout: 'gallery' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('region', { name: 'Fixados' })).toBeVisible()
    await expect(stickyBodyOf(canvasElement)).toBeNull()
  },
}

export const TableHidesTheGallerySlot: Story = {
  play: async ({ canvasElement }) => {
    await findStickyBody(canvasElement)
    await expect(
      within(canvasElement).queryByRole('region', { name: 'Fixados' }),
    ).toBeNull()
  },
}

export const SingleLayoutOffersNoLayoutMode: Story = {
  render: () => (
    <Collection
      definition={galleryOnlyView}
      parts={galleryOnlyParts}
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
