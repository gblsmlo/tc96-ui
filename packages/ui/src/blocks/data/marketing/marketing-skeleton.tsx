import { Skeleton } from '@tc96/ui/skeleton'
import { TableLoadSkeleton } from '../shared/table/table-load-state'

const rows = ['a', 'b', 'c', 'd', 'e', 'f']

/**
 * Loading placeholder of `Marketing`: skeleton shapes laid out like its
 * content, announced to screen readers with `label`. `Marketing` renders it
 * while `pending` is set.
 */
export function MarketingSkeleton({
  label,
}: Readonly<{
  /**
   * Accessible name announced while the skeleton is shown; the block passes
   * `labels.loading`.
   */
  label: string
}>) {
  return (
    <TableLoadSkeleton className="grid gap-4" label={label}>
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-8 w-64 max-w-full" />
        <Skeleton className="h-8 w-56" />
      </div>
      <div className="grid gap-2 rounded-md border p-3">
        {rows.map((id) => (
          <div
            className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center gap-4 py-1.5"
            key={id}
          >
            <div className="flex items-center gap-3">
              <Skeleton className="size-8 shrink-0 rounded-lg" />
              <div className="grid gap-1.5">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
            <Skeleton className="h-5 w-16 rounded-sm" />
            <Skeleton className="ms-auto h-4 w-20" />
            <Skeleton className="ms-auto h-4 w-14" />
          </div>
        ))}
      </div>
    </TableLoadSkeleton>
  )
}
