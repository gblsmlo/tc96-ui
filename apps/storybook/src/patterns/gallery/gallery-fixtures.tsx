import type { Decorator } from '@storybook/react-vite'
import type { GalleryViewProps } from '@tc96/patterns'
import type { CollectionItem } from '../collection/fixtures/default-collection'

export const galleryControls = {
  include: [
    'columns',
    'pageSize',
    'emptyMessage',
    'loading',
    'loadingCount',
  ] satisfies (keyof GalleryViewProps<CollectionItem>)[],
}

export const documentsPath = '/patterns/documents'

export const DOCUMENTS_PAGE_SIZE = 9

export const GalleryCanvas: Decorator = (Story) => (
  <div className="w-full max-w-5xl min-w-0 p-4">
    <Story />
  </div>
)

export const FixedGalleryCanvas: Decorator = (Story) => (
  <div className="h-160 w-full max-w-5xl min-w-0 overflow-auto p-4">
    <Story />
  </div>
)
