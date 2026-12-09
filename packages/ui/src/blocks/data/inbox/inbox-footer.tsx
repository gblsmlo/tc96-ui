import { CollectionPagination } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type { InboxLabels } from './types'

export interface InboxFooterProps {
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: InboxLabels
  /** The records are loading: the pagination stays on screen, disabled. */
  loading?: boolean
  /** The last mark-as-read failed; shows the error notice. */
  markError: boolean
  /** Called with the new page when the user changes it. */
  onPageChange: (page: number) => void
  /** Current page, starting at 1. */
  page: number
  /** Number of pages. */
  pageCount?: number
  /** Records per page. */
  pageSize?: number
  /** Total number of records across every page. */
  total?: number
}

/** Footer of `Inbox`: the record count and the save bar actions. Renders what it gets. */
export function InboxFooter({
  labels,
  loading,
  markError,
  onPageChange,
  page,
  pageCount,
  pageSize,
  total,
}: Readonly<InboxFooterProps>) {
  if (!markError && pageCount === undefined) return null

  return (
    <div className="flex flex-col gap-2" data-slot="inbox-footer">
      {markError ? (
        <p
          className="text-center text-destructive-foreground text-sm"
          role="alert"
        >
          {labels.markError}
        </p>
      ) : null}
      {pageCount !== undefined ? (
        <CollectionPagination
          buttonLabels={labels.paginationButtons}
          formatRange={labels.pageRange}
          label={labels.pagination}
          loading={loading}
          onPageChange={onPageChange}
          page={page}
          pageCount={pageCount}
          pageSize={pageSize}
          total={total}
        />
      ) : null}
    </div>
  )
}
