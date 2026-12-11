'use client'

import type { ReactNode } from 'react'
import { CollectionPagination } from '../../collection-pagination/components/collection-pagination'
import { formatCollectionViewText } from '../lib/resolve-collection-view-texts'
import type {
  CollectionViewInput,
  CollectionViewTexts,
  CollectionViewTextsOf,
} from '../types/definition'
import type { CollectionViewChangeOf } from '../types/state'

export interface CollectionViewFooterProps<D extends CollectionViewInput> {
  definition: D
  texts: CollectionViewTextsOf<D>
  page: number
  pageCount: number | undefined
  pageSize: number | undefined
  total: number | undefined
  slot: ReactNode
  onChange: (change: CollectionViewChangeOf<D>) => void
}

export function CollectionViewFooter<D extends CollectionViewInput>({
  definition,
  onChange,
  page,
  pageCount,
  pageSize,
  slot,
  texts,
  total,
}: Readonly<CollectionViewFooterProps<D>>): ReactNode {
  const resolved: CollectionViewTexts = texts
  const pageSizes = definition.pageSizes
  const paginated = definition.pagination === true && pageCount !== undefined
  if (!paginated && slot == null) return null

  return (
    <>
      {paginated ? (
        <CollectionPagination
          buttonLabels={{
            first: resolved.firstPage,
            last: resolved.lastPage,
            next: resolved.nextPage,
            previous: resolved.previousPage,
          }}
          formatRange={(first, last, count) =>
            formatCollectionViewText(resolved.pageRange, {
              first,
              last,
              total: count,
            })
          }
          label={resolved.pagination}
          onPageChange={(next) => onChange({ page: next, type: 'page' })}
          onPageSizeChange={
            pageSizes === undefined
              ? undefined
              : (size) =>
                  onChange({
                    pageSize: size,
                    type: 'pageSize',
                  } as CollectionViewChangeOf<D>)
          }
          page={page}
          pageCount={pageCount}
          pageSize={pageSize}
          pageSizeLabel={resolved.pageSize}
          pageSizeOptions={pageSizes}
          total={total}
        />
      ) : null}
      {slot}
    </>
  )
}
