'use client'

import {
  CaretDoubleLeftIcon,
  CaretDoubleRightIcon,
  CaretLeftIcon,
  CaretRightIcon,
  type Icon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from '@tc96/primitives/pagination'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { type ReactNode, useId } from 'react'
import { clampPage, pageRange } from '../../layout-shared/lib/page-range'
import { formatCollectionText } from '../lib/resolve-collection-texts'
import { useCollectionBusy } from '../store/collection-busy'
import type {
  CollectionDefinition,
  CollectionTexts,
  CollectionTextsOf,
} from '../types/definition'
import type { CollectionChangeOf } from '../types/state'

export interface CollectionFooterProps<D extends CollectionDefinition> {
  definition: D
  texts: CollectionTextsOf<D>
  page: number
  pageCount: number | undefined
  pageSize: number | undefined
  total: number | undefined
  slot: ReactNode
  onChange: (change: CollectionChangeOf<D>) => void
}

export function CollectionFooter<D extends CollectionDefinition>({
  definition,
  onChange,
  page,
  pageCount,
  pageSize,
  slot,
  texts,
  total,
}: Readonly<CollectionFooterProps<D>>): ReactNode {
  const resolved: CollectionTexts = texts
  const busy = useCollectionBusy()
  const pageSizeLabelId = useId()
  const pageSizes = definition.pageSizes
  if (definition.pagination !== true || pageCount === undefined) return slot

  const { lastPage, page: current } = clampPage(page, pageCount)
  const goTo = (next: number) => onChange({ page: next, type: 'page' })
  const step = (
    label: string,
    StepIcon: Icon,
    target: number,
    ends: boolean,
  ) => (
    <PaginationItem>
      <Button
        aria-label={label}
        disabled={busy || ends}
        onClick={() => goTo(target)}
        size="icon-sm"
        variant="ghost"
      >
        <StepIcon aria-hidden="true" />
      </Button>
    </PaginationItem>
  )
  const summary =
    total !== undefined && pageSize !== undefined ? (
      <p
        aria-live="polite"
        className="whitespace-nowrap px-2 text-muted-foreground text-sm tabular-nums"
      >
        {formatCollectionText(
          resolved.pageRange,
          pageRange(current, pageSize, total),
        )}
      </p>
    ) : null
  const pager = (
    <Pagination
      aria-label={resolved.pagination}
      className="mx-0 ml-auto w-auto justify-end"
    >
      <PaginationContent>
        {step(resolved.firstPage, CaretDoubleLeftIcon, 1, current <= 1)}
        {step(resolved.previousPage, CaretLeftIcon, current - 1, current <= 1)}
        <PaginationItem>
          <span
            aria-current="page"
            className="whitespace-nowrap px-2 text-muted-foreground text-sm tabular-nums"
            data-slot="collection-pagination-page"
          >
            {`${current} / ${lastPage}`}
          </span>
        </PaginationItem>
        {step(
          resolved.nextPage,
          CaretRightIcon,
          current + 1,
          current >= lastPage,
        )}
        {step(
          resolved.lastPage,
          CaretDoubleRightIcon,
          lastPage,
          current >= lastPage,
        )}
      </PaginationContent>
    </Pagination>
  )

  return (
    <>
      <div
        aria-busy={busy || undefined}
        className="flex flex-wrap items-center justify-between gap-2 py-2"
        data-slot="collection-pagination"
      >
        {pageSizes?.length ? (
          <>
            <div
              className="flex shrink-0 items-center gap-2 px-2"
              data-slot="collection-pagination-page-size"
            >
              <span
                className="whitespace-nowrap text-muted-foreground text-sm"
                id={pageSizeLabelId}
              >
                {resolved.pageSize}
              </span>
              <Select
                disabled={busy}
                items={pageSizes.map((size) => ({
                  label: String(size),
                  value: size,
                }))}
                onValueChange={(size) => {
                  if (size !== null)
                    onChange({
                      pageSize: size,
                      type: 'pageSize',
                    } as CollectionChangeOf<D>)
                }}
                value={pageSize ?? null}
              >
                <SelectTrigger
                  aria-labelledby={pageSizeLabelId}
                  className="min-w-0"
                  size="sm"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectPopup listProps={{ 'aria-labelledby': pageSizeLabelId }}>
                  {pageSizes.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
            </div>
            <div className="ml-auto flex flex-wrap items-center gap-2">
              {summary}
              {pager}
            </div>
          </>
        ) : (
          <>
            {summary}
            {pager}
          </>
        )}
      </div>
      {slot}
    </>
  )
}
