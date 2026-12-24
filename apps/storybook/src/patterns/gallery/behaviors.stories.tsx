import { GalleryView } from '@tc96/patterns'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import type { DocumentActions } from '../collection/fixtures/document-renderers'
import {
  type DocumentRecord,
  initialDocuments,
} from '../collection/fixtures/documents'
import {
  BoundedGallery,
  ComposedGallery,
  DOCUMENTS_PAGE_SIZE,
  DocumentsGallery,
  GalleryCanvas,
  galleryArgs,
  LOAD_DELAY,
} from './gallery-fixtures'

const meta = preview.type<{ args: DocumentActions }>().meta({
  args: { onArchive: fn(), onOpen: fn(), onTogglePin: fn() },
  component: metaComponent<DocumentActions>(GalleryView),
  decorators: [GalleryCanvas],
  render: (args) => <DocumentsGallery actions={args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Gallery/Behaviors',
})

const firstPage = initialDocuments.slice(0, DOCUMENTS_PAGE_SIZE)

const lastPage = initialDocuments.slice(DOCUMENTS_PAGE_SIZE)

const galleryIn = (canvasElement: HTMLElement) => {
  const gallery = canvasElement.querySelector<HTMLElement>(
    '[data-slot="gallery-view"]',
  )
  if (!gallery) throw new Error('The story did not render the gallery.')
  return gallery
}

const heightOf = (element: Element) => element.getBoundingClientRect().height

const titlesIn = (canvasElement: HTMLElement) =>
  within(canvasElement)
    .getAllByRole('heading')
    .map((heading) => heading.textContent)

const titlesOf = (documents: readonly DocumentRecord[]) =>
  documents.map((document) => document.title)

export const KeepsTheHeightWhenTheRecordsLoad = meta.story({
  render: () => <DocumentsGallery loadingFor={LOAD_DELAY} />,
  play: async ({ canvas, canvasElement }) => {
    const gallery = galleryIn(canvasElement)
    await expect(canvas.getAllByRole('status')).toHaveLength(
      DOCUMENTS_PAGE_SIZE,
    )
    const loadingHeight = heightOf(gallery)

    await canvas.findByRole(
      'heading',
      { name: firstPage[0]?.title },
      { timeout: LOAD_DELAY * 2 },
    )
    await expect(heightOf(gallery)).toBe(loadingHeight)
  },
})

export const StopsBeingBusyWhenTheRecordsLoad = meta.story({
  render: () => <DocumentsGallery loadingFor={LOAD_DELAY} />,
  play: async ({ canvas, canvasElement }) => {
    const gallery = galleryIn(canvasElement)
    await expect(gallery).toHaveAttribute('aria-busy', 'true')

    await canvas.findByRole(
      'heading',
      { name: firstPage[0]?.title },
      { timeout: LOAD_DELAY * 2 },
    )
    await expect(canvas.queryAllByRole('status')).toHaveLength(0)
    await expect(gallery).not.toHaveAttribute('aria-busy')
  },
})

export const ShowsFourSkeletonsWithoutAPageSize = meta.story({
  render: () => <ComposedGallery {...galleryArgs} loading />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByRole('status', { name: 'Carregando registro' }),
    ).toHaveLength(4)
  },
})

export const ShowsOneSkeletonPerCardOfThePage = meta.story({
  render: () => <ComposedGallery {...galleryArgs} loading pageSize={6} />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByRole('status', { name: 'Carregando registro' }),
    ).toHaveLength(6)
  },
})

export const KeepsTheOrderOfTheCollection = meta.story({
  play: async ({ canvasElement }) => {
    await expect(titlesIn(canvasElement)).toEqual(titlesOf(firstPage))
  },
})

export const ControlsOfACardKeepTheirClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: `Ações de ${firstPage[0]?.title}` }),
    )
    const open = await screen.findByRole('menuitem', { name: 'Abrir' })
    await waitFor(() => expect(open).toBeVisible())
    await userEvent.click(open)
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())

    await expect(args.onArchive).not.toHaveBeenCalled()
    await expect(args.onTogglePin).not.toHaveBeenCalled()
    await expect(args.onOpen).toHaveBeenCalledOnce()
    await expect(args.onOpen).toHaveBeenCalledWith(firstPage[0]?.id)
  },
})

export const KeepsTheHeightOnAPartialPage = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    const gallery = galleryIn(canvasElement)
    const fullPageHeight = heightOf(gallery)
    await expect(lastPage.length).toBeLessThan(firstPage.length)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Próxima página' }),
    )
    await canvas.findByRole('heading', { name: lastPage[0]?.title })
    await expect(titlesIn(canvasElement)).toEqual(titlesOf(lastPage))
    await expect(heightOf(gallery)).toBe(fullPageHeight)
  },
})

export const ShowsTheMessageWhenEmpty = meta.story({
  render: () => <ComposedGallery {...galleryArgs} empty />,
  play: async ({ canvas }) => {
    await expect(canvas.queryAllByRole('heading')).toHaveLength(0)
    await expect(canvas.getByText(galleryArgs.emptyMessage)).toBeVisible()
  },
})

export const ScrollsInsideABoundedParent = meta.story({
  render: () => <BoundedGallery />,
  play: async ({ canvas, canvasElement }) => {
    const viewport = galleryIn(canvasElement).closest(
      '[data-slot="scroll-area-viewport"]',
    )
    if (!viewport) throw new Error('The gallery is outside a scroll area.')
    const pager = canvas.getByRole('navigation', {
      name: 'Paginação de documentos',
    })

    await expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight)
    await expect(pager.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      viewport.getBoundingClientRect().bottom,
    )
  },
})
