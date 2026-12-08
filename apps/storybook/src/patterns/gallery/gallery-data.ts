import type {
  GalleryPageSize,
  GalleryRowSkeletonAnatomy,
} from '@tc96/ui/patterns'

export const documentCardAnatomy: GalleryRowSkeletonAnatomy = {
  action: true,
  density: 'compact',
  descriptionLines: 3,
}

export const galleryPageSizes: GalleryPageSize[] = [3, 6, 9, 12]

export const LOAD_DELAY = 2000
