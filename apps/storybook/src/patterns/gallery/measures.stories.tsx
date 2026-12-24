import { GalleryView } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import { initialDocuments } from '../collection/fixtures/documents'
import {
  BoundedGallery,
  DOCUMENTS_PAGE_SIZE,
  DocumentsGallery,
  GalleryCanvas,
  type GalleryStoryArgs,
  galleryArgs,
  galleryIn,
  LOAD_DELAY,
} from './gallery-fixtures'

const meta = preview.type<{ args: GalleryStoryArgs }>().meta({
  args: galleryArgs,
  component: metaComponent<GalleryStoryArgs>(GalleryView),
  decorators: [GalleryCanvas],
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Gallery/Measures',
})

export const LoadingKeepsTheHeight = meta.story({
  render: () => <DocumentsGallery loadingFor={LOAD_DELAY} />,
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
