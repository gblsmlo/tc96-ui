import { GalleryView } from '@tc96/patterns'
import { expect, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import { LOAD_DELAY, loadingStory } from '../../mocks/mocked-records.ts'
import { initialDocuments } from '../collection/fixtures/documents'
import {
  DOCUMENTS_PAGE_SIZE,
  GalleryCanvas,
  documentsPath,
} from './gallery-fixtures'
import {
  BoundedGallery,
  ComposedGallery,
  DocumentsGallery,
  type GalleryStoryArgs,
  galleryArgs,
  galleryIn,
} from './gallery-harness'

const meta = preview.type<{ args: GalleryStoryArgs }>().meta({
  args: galleryArgs,
  component: metaComponent<GalleryStoryArgs>(GalleryView),
  decorators: [GalleryCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Gallery/Measures',
})

export const LoadingKeepsTheHeight = meta.story({
  ...loadingStory(documentsPath, initialDocuments),
  render: () => <DocumentsGallery fetched />,
  play: async ({ canvas, canvasElement }) => {
    const gallery = galleryIn(canvasElement)
    await expect(canvas.getAllByRole('status')).toHaveLength(
      DOCUMENTS_PAGE_SIZE,
    )
    const loadingHeight = gallery.getBoundingClientRect().height

    await canvas.findByRole(
      'heading',
      { name: initialDocuments[0]?.title },
      { timeout: LOAD_DELAY * 2 },
    )
    await expect(gallery.getBoundingClientRect().height).toBe(loadingHeight)
  },
})

export const ColumnsSetTheWideGrid = meta.story({
  render: () => (
    <>
      <ComposedGallery {...galleryArgs} />
      <ComposedGallery {...galleryArgs} columns={4} />
    </>
  ),
  play: async ({ canvasElement }) => {
    const wide = window.matchMedia('(min-width: 64rem)').matches
    const columns = [
      ...canvasElement.querySelectorAll('[data-slot="gallery-view"]'),
    ].map(
      (grid) => getComputedStyle(grid).gridTemplateColumns.split(' ').length,
    )
    await expect(wide).toBe(true)
    await expect(columns).toEqual([3, 4])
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

export const APinnedCardStaysWhileTheOthersScroll = meta.story({
  render: () => <BoundedGallery pinnedId={initialDocuments[4]?.id} />,
  play: async ({ canvasElement }) => {
    const gallery = galleryIn(canvasElement)
    const viewport = gallery.closest('[data-slot="scroll-area-viewport"]')
    const [pinned, next] = gallery.children
    if (!viewport || !pinned || !next) throw new Error('No card to measure.')
    const topOf = (card: Element) => card.getBoundingClientRect().top
    const before = { next: topOf(next), pinned: topOf(pinned) }
    await expect(before.pinned).toBe(before.next)

    viewport.scrollTop = 50
    await waitFor(() => expect(topOf(next)).toBe(before.next - 50))
    await expect(topOf(pinned)).toBe(before.pinned)
  },
})
