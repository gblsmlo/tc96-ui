'use client'

import { Empty, EmptyDescription } from '@tc96/primitives/empty'
import { useVocabulary } from '@tc96/primitives/lib/locale'
import { cn } from '@tc96/utils'
import { type ReactNode, useRef } from 'react'
import { skeletonKeys } from '../../layout-shared/lib/skeleton-keys'
import type { CollectionRecords } from '../../layout-shared/types/collection-records'
import type { CollectionViewStatusProps } from '../../layout-shared/types/view-status'
import { usePinnedCards } from '../hooks/use-pinned-cards'
import {
  GalleryRowSkeleton,
  type GalleryRowSkeletonAnatomy,
} from './gallery-row-skeleton'
import { galleryGridClassName } from './gallery-grid-class-name'
import { GalleryScrollArea } from './gallery-scroll-area'
import { GalleryViewItem } from './gallery-view-item'

/** Cards per page. */
export type GalleryPageSize = 3 | 6 | 9 | 12

const pageRowsClassName = {
  3: 'grid-rows-[repeat(3,minmax(13rem,auto))] sm:grid-rows-[repeat(2,minmax(13rem,auto))] lg:grid-rows-[repeat(1,minmax(13rem,auto))]',
  6: 'grid-rows-[repeat(6,minmax(13rem,auto))] sm:grid-rows-[repeat(3,minmax(13rem,auto))] lg:grid-rows-[repeat(2,minmax(13rem,auto))]',
  9: 'grid-rows-[repeat(9,minmax(13rem,auto))] sm:grid-rows-[repeat(5,minmax(13rem,auto))] lg:grid-rows-[repeat(3,minmax(13rem,auto))]',
  12: 'grid-rows-[repeat(12,minmax(13rem,auto))] sm:grid-rows-[repeat(6,minmax(13rem,auto))] lg:grid-rows-[repeat(4,minmax(13rem,auto))]',
} as const satisfies Record<GalleryPageSize, string>

const pinnedCardClassName =
  'relative grid min-w-0 data-fixed:sticky data-fixed:z-20 data-fixed:before:pointer-events-none data-fixed:before:absolute data-fixed:before:-inset-x-1.5 data-fixed:before:-top-3 data-fixed:before:-bottom-3 data-fixed:before:-z-10 data-fixed:before:bg-background'

/** Props of `GalleryView`. */
export interface GalleryViewProps<
  TRecord,
> extends CollectionViewStatusProps<GalleryRowSkeletonAnatomy> {
  /** Records to show, flat and in source order; only `getKey` and `records` are read. */
  collection: CollectionRecords<TRecord>
  /** Columns from `lg` on; below it the grid has one column, two from `sm`. */
  columns?: 3 | 4
  /** Size of the page the consumer passes. Reserves the height of a full page and sets the skeleton count while loading; it does not paginate. */
  pageSize?: GalleryPageSize
  /** Whether a record is pinned: its card comes first and stays in place while the others scroll under it. */
  getRecordPinned?: (record: TRecord) => boolean
  /** Renders the card of one record. */
  renderRecord: (record: TRecord) => ReactNode
}

/** Responsive grid of cards (one column, two from `sm`, `columns` from `lg`) over one collection, with loading and empty states. Pinned cards come first and stay in place while the others scroll. Never groups, sorts or paginates. */
export function GalleryView<TRecord>({
  collection,
  columns = 3,
  emptyMessage: emptyMessageProp,
  getRecordPinned,
  loading = false,
  loadingAnatomy,
  loadingCount = 4,
  loadingLabel,
  pageSize,
  renderRecord,
}: GalleryViewProps<TRecord>) {
  const { viewStatus: viewStatusLabels } = useVocabulary()
  const emptyMessage = emptyMessageProp ?? viewStatusLabels.empty
  const gridRef = useRef<HTMLDivElement>(null)
  const pinned: TRecord[] = []
  const rest: TRecord[] = []
  for (const record of collection.records) {
    ;(getRecordPinned?.(record) ? pinned : rest).push(record)
  }
  usePinnedCards(gridRef, loading ? 0 : pinned.length)

  return (
    <GalleryScrollArea>
      <div
        aria-busy={loading ? 'true' : undefined}
        className={cn(
          galleryGridClassName[columns],
          pageSize && (loading || collection.records.length > 0)
            ? [
                pageRowsClassName[pageSize],
                columns === 4 &&
                  pageSize === 12 &&
                  'lg:grid-rows-[repeat(3,minmax(13rem,auto))]',
              ]
            : undefined,
        )}
        data-columns={columns}
        data-page-size={pageSize}
        data-slot="gallery-view"
        ref={gridRef}
      >
        {loading ? (
          skeletonKeys('gallery-loading', pageSize ?? loadingCount).map(
            (skeletonKey) => (
              <GalleryRowSkeleton
                key={skeletonKey}
                {...loadingAnatomy}
                {...(loadingLabel ? { label: loadingLabel } : {})}
              />
            ),
          )
        ) : collection.records.length ? (
          <>
            {pinned.map((record) => (
              <div
                className={pinnedCardClassName}
                data-slot="gallery-pinned-card"
                key={collection.getKey(record)}
              >
                <GalleryViewItem record={record} renderRecord={renderRecord} />
              </div>
            ))}
            {rest.map((record) => (
              <GalleryViewItem
                record={record}
                key={collection.getKey(record)}
                renderRecord={renderRecord}
              />
            ))}
          </>
        ) : (
          <Empty className="col-span-full">
            <EmptyDescription>{emptyMessage}</EmptyDescription>
          </Empty>
        )}
      </div>
    </GalleryScrollArea>
  )
}
