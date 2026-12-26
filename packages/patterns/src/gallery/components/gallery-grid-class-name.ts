/** The grid classes of each number of columns. Apart from `GalleryView`, so a loading fallback reads them without loading the view. */
export const galleryGridClassName = {
  3: 'grid min-w-0 grid-cols-1 items-stretch gap-3 p-2 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid min-w-0 grid-cols-1 items-stretch gap-3 p-2 sm:grid-cols-2 lg:grid-cols-4',
} as const
