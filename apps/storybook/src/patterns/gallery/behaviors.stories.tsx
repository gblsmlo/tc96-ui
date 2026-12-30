import { GalleryView } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import { initialDocuments } from '../collection/fixtures/documents'
import { DOCUMENTS_PAGE_SIZE, GalleryCanvas } from './gallery-fixtures'
import {
  DocumentsGallery,
  type GalleryStoryArgs,
  galleryArgs,
  galleryIn,
} from './gallery-harness'

const meta = preview.type<{ args: GalleryStoryArgs }>().meta({
  args: galleryArgs,
  component: metaComponent<GalleryStoryArgs>(GalleryView),
  decorators: [GalleryCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Gallery/Behaviors',
})

const lastPage = initialDocuments.slice(DOCUMENTS_PAGE_SIZE)

export const KeepsTheHeightOnAPartialPage = meta.story({
  render: () => <DocumentsGallery />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const gallery = galleryIn(canvasElement)
    const fullPageHeight = gallery.getBoundingClientRect().height

    await userEvent.click(
      canvas.getByRole('button', { name: 'Próxima página' }),
    )
    await canvas.findByRole('heading', { name: lastPage[0]?.title })
    await expect(canvas.getAllByRole('heading')).toHaveLength(lastPage.length)
    await expect(gallery.getBoundingClientRect().height).toBe(fullPageHeight)
  },
})
