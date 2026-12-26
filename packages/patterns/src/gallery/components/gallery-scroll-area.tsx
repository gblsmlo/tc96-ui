import { ScrollArea } from '@tc96/primitives/scroll-area'
import type { ReactNode } from 'react'

/** The scroll box of the gallery, without its cards. Apart from `GalleryView`, so a loading fallback draws it without loading the view. */
export function GalleryScrollArea({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <ScrollArea
      className="min-w-0 flex-1"
      data-slot="gallery-view-scroll-area"
      verticalScrollbarProps={{ className: 'mx-px' }}
      viewportProps={{
        className:
          'mask-b-from-[calc(100%-min(var(--fade-size),var(--scroll-area-overflow-y-end)))] [--fade-size:1.5rem]',
      }}
    >
      {children}
    </ScrollArea>
  )
}
